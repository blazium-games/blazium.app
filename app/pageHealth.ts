// Collects page errors and page speed for one report per page load. The same file
// is in games_nginx and blazium.app: change both. No cookies, no identifier, and no
// error text, because a message can quote what a visitor typed.

const MAX_ERRORS = 10;
const HYDRATION = /Minified React error #(?:418|419|421|422|423|425)\b|hydrat/i;

type Frame = { file: string; line: number; column: number; function: string };
type PageError = { type: string; file?: string; line?: number; function: string; stack?: Frame[]; scene: string; count: number; first_in_run: true };

export type PageHealth = {
  /** Call after every navigation, so one look at a private page ends the collection. */
  check: () => unknown;
  /** An error that React gave to an error page instead of the window. */
  report: (error: unknown) => void;
};

/** Our own scripts in a stack, newest call first. Null when a browser add-on is in it. */
export function ownFrames(stack: string, origin: string): Frame[] | null {
  if (/\b[a-z-]+-extension:\/\//i.test(stack)) return null;
  const frames: Frame[] = [];
  for (const row of stack.split("\n")) {
    // Chrome writes `at f (url:1:2)`, Firefox and Safari write `f@url:1:2`.
    const [, chrome, other, url = "", line, column] = /^(?:\s*at (?:(.*?) \()?|([^\s@]*)@)(https?:\/\/[^\s()]+?):(\d+):(\d+)\)?$/.exec(row) || [];
    const file = url.startsWith(origin) ? /^\/assets\/[\w.-]+\.js(?=$|[?#])/.exec(url.slice(origin.length)) : null;
    const name = /^(?:async )?(?:new )?([\w$.]{1,128})$/.exec(chrome || other || "");
    if (file) frames.push({ file: origin + file[0], line: Number(line), column: Number(column), function: name?.[1] || "" });
  }
  return frames.slice(0, 15);
}

/** Such as "Firefox 146". Nothing finer than the main version. */
export function browserName(agent: string) {
  const [, name = "", version] = /\b(Edg|OPR|Firefox)[A-Za-z]*\/(\d+)/.exec(agent) || /\b(Chrome)\/(\d+)/.exec(agent) || /\b(Version)\/(\d+).*Safari/.exec(agent) || [];
  return name ? `${{ Edg: "Edge", OPR: "Opera", Version: "Safari" }[name] || name} ${version}` : "other";
}

const newID = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join("");
// The histogram buckets of the metrics store, eight for each doubling.
const bucketOf = (value: number) => value > 0 ? Math.min(Math.max(Math.ceil((Math.log2(value) + 10) * 8), 0), 400) : 0;

/**
 * Sends once, when the page is hidden: the speed to the metrics store and, only
 * if there were any, the errors to the error store. The random id of a delivery
 * lets a store drop a copy of it and is never used again.
 *
 * `api` is the base address of games_service and `app` the site's app id there.
 * `page` gives the public name of the page now, or "" when nothing may be
 * collected. `requestName` gives a public name for a path of this site, or "".
 */
export function startPageHealth({ api, app, page, requestName }: { api: string; app: string; page: () => string; requestName: (path: string) => string }): PageHealth | undefined {
  // Speed belongs to the page that was loaded, not to the one it ended on.
  const loaded = page();
  if (!loaded) return undefined;
  const errors = new Map<string, PageError>();
  const seen = new WeakSet<Error>();
  // A tab that opened in the background paints late, which says nothing about the page.
  const background = document.visibilityState === "hidden";
  let lcp = 0;
  let cls = 0;
  let shift = { start: 0, last: 0, sum: 0 };
  const slow = new Map<number, number>();
  let done = false;
  // One look at a private page or a withdrawn consent ends it: nothing is sent.
  const allowed = () => {
    const now = done ? "" : page();
    if (!now) done = true;
    return now;
  };

  const add = (error: Pick<PageError, "type" | "function" | "stack">) => {
    const now = allowed();
    if (!now) return;
    const key = JSON.stringify([error, now]);
    const known = errors.get(key);
    const top = error.stack?.[0];
    if (known) known.count++;
    else if (errors.size < MAX_ERRORS) errors.set(key, { ...error, ...top && { file: top.file, line: top.line }, scene: "res:/" + now, count: 1, first_in_run: true });
  };

  const thrown = (value: unknown) => {
    if (!(value instanceof Error) || seen.has(value) || !allowed()) return;
    seen.add(value);
    // The stack starts with the message, which can hold anything.
    const stack = ownFrames(String(value.stack || "").replace(value.message, ""), location.origin);
    // A stack with none of our files is a browser add-on or an injected script.
    if (!stack?.length) return;
    const name = /^(?:[A-Z]+[a-z]+){0,3}Error$/.test(value.name) ? value.name : "Error";
    add({ type: HYDRATION.test(value.message) ? "HydrationError" : name, function: stack[0]!.function, stack });
  };

  addEventListener("error", event => thrown(event.error));
  addEventListener("unhandledrejection", event => thrown(event.reason));

  // Asks for no consent here: reading a cookie is slow while a page loads. It is asked
  // when the page starts, after every navigation, for every error and before sending.
  const observe = (type: string, each: (entry: any) => void, options = {}) => {
    try {
      const observer = new PerformanceObserver(list => { if (!done) list.getEntries().forEach(each); });
      observer.observe({ type, buffered: true, ...options } as PerformanceObserverInit);
      return () => observer.takeRecords().forEach(each);
    } catch {
      return () => {};
    }
  };
  const flush = [
    observe("largest-contentful-paint", entry => { lcp = entry.startTime; }),
    observe("layout-shift", entry => {
      if (entry.hadRecentInput) return;
      const joined = entry.startTime - shift.last < 1000 && entry.startTime - shift.start < 5000;
      shift = { start: joined ? shift.start : entry.startTime, last: entry.startTime, sum: (joined ? shift.sum : 0) + entry.value };
      cls = Math.max(cls, shift.sum);
    }),
    observe("event", entry => {
      if (entry.interactionId) slow.set(entry.interactionId, Math.max(slow.get(entry.interactionId) || 0, entry.duration));
    }, { durationThreshold: 40 }),
    observe("resource", entry => {
      if (!(entry.responseStatus >= 400) || !entry.name.startsWith(location.origin + "/")) return;
      const path = new URL(entry.name).pathname;
      const name = /^\/assets\/[\w.-]+\.(?:js|css)$/.test(path) ? "/assets/*" + path.slice(path.lastIndexOf(".")) : requestName(path.replace(/\.data$/, "")) || "[other]";
      add({ type: "http_" + entry.responseStatus, function: name });
    }),
  ];

  // INP is close to the slowest interaction, less one for every 50 made.
  const inp = () => {
    const made = (performance as any).interactionCount ?? slow.size;
    return [...slow.values()].sort((a, b) => b - a)[Math.min(slow.size - 1, Math.floor(made / 50))] || 0;
  };

  const post = (path: string, body: object) => void fetch(`${api}/public/${path}`, {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "Content-Type": "application/json", "X-App-Id": app, "X-Build-Id": (window as any).__reactRouterManifest?.version || "unknown" },
    body: JSON.stringify({ os: "web", ...body }),
  }).catch(() => {});

  const send = () => {
    if (!allowed()) return;
    flush.forEach(take => take());
    done = true;
    const now = Math.floor(Date.now() / 1000);
    const speed = (name: string, unit: string, value: number) => ({
      id: newID(), name, unit, type: "distribution", start: now, end: now, count: 1, sum: value, min: value, max: value, buckets: [[bucketOf(value), 1]],
    });
    const windows = [];
    if (lcp && !background) windows.push(speed("page.lcp", "ms", Math.round(lcp)));
    if (slow.size) windows.push(speed("page.inp", "ms", Math.round(inp())));
    // Only browsers that can measure it. Others would add a perfect 0.
    if ((globalThis as any).LayoutShift) windows.push(speed("page.cls", "score", Math.round(cls * 1000) / 1000));
    if (windows.length) post("metrics", { scene: loaded, windows });
    if (errors.size) post("errors", { id: newID(), engine_version: browserName(navigator.userAgent), errors: [...errors.values()] });
  };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") send(); });
  addEventListener("pagehide", send);
  return { check: allowed, report: thrown };
}
