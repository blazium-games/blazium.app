import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { LOCALES } from "../app/i18n/locale.ts";
import { allowPageHealth, pageHealthAllowed } from "../app/lib/pageHealthChoice.ts";
import { startSiteHealth } from "../app/lib/siteHealth.ts";
import { routeName } from "../app/lib/siteHealth.server.ts";
import { ServerHealth } from "../app/serverHealth.ts";
import type { PageCopy } from "../app/i18n/pages/en.ts";

type Call = { url: string; init: { headers: Record<string, string>; body: string; credentials?: string } };
const real = { ...Object.getOwnPropertyDescriptors(globalThis) };
let calls: Call[];

function browser(address: string) {
  const store = new Map<string, string>();
  const page = new EventTarget();
  const doc = Object.assign(new EventTarget(), { visibilityState: "visible" });
  const set = (name: string, value: unknown) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  set("window", Object.assign(page, { __reactRouterManifest: { version: "0d3f55aa" } }));
  (page as any).top = page;
  set("document", doc);
  set("location", new URL(address));
  set("navigator", { userAgent: "Mozilla/5.0 Firefox/146.0" });
  set("addEventListener", page.addEventListener.bind(page));
  set("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
    removeItem: (key: string) => store.delete(key),
  });
  return {
    fail: () => page.dispatchEvent(Object.assign(new Event("error"), {
      error: Object.assign(new TypeError("typed: hunter2"), { stack: "TypeError: typed: hunter2\n    at open (https://blazium.app/assets/root-BUHsd8_1.js:1:200)" }),
    })),
    leave: () => page.dispatchEvent(new Event("pagehide")),
  };
}

beforeEach(() => {
  calls = [];
  Object.defineProperty(globalThis, "fetch", { value: async (url: string, init: Call["init"]) => { calls.push({ url, init }); return new Response(); }, configurable: true, writable: true });
});
afterEach(() => {
  for (const name of ["window", "document", "location", "navigator", "addEventListener", "localStorage", "fetch"]) {
    if (real[name as keyof typeof real]) Object.defineProperty(globalThis, name, real[name as keyof typeof real]!);
    else delete (globalThis as any)[name];
  }
});

test("nothing is collected before the visitor agrees, or after a no", () => {
  const tab = browser("https://blazium.app/features");
  assert.equal(pageHealthAllowed(), false);
  assert.equal(startSiteHealth("https://store.example"), undefined);
  allowPageHealth(true);
  startSiteHealth("https://store.example");
  tab.fail();
  allowPageHealth(false);
  tab.leave();
  assert.equal(calls.length, 0);
});

test("one report holds the public page name, the deploy and no error text", () => {
  const tab = browser("https://blazium.app/de/features/#editor");
  allowPageHealth(true);
  startSiteHealth("https://store.example");
  tab.fail();
  tab.leave();
  tab.leave();
  assert.deepEqual(calls.map(call => call.url), ["https://store.example/public/errors"]);
  const { init } = calls[0]!;
  assert.equal(init.credentials, "omit");
  assert.equal(init.headers["X-App-Id"], "7963dac7-54a7-4254-8d76-790bef5b30ea");
  assert.equal(init.headers["X-Build-Id"], "0d3f55aa");
  const body = JSON.parse(init.body);
  assert.equal(body.engine_version, "Firefox 146");
  assert.equal(body.errors[0].scene, "res://features");
  assert.equal(body.errors[0].stack[0].column, 200);
  assert.doesNotMatch(init.body, /hunter2/);
});

test("an address with a query or an unknown page sends nothing", () => {
  for (const address of ["https://blazium.app/features?email=a@b.example", "https://blazium.app/redeem/SECRET"]) {
    browser(address);
    allowPageHealth(true);
    assert.equal(startSiteHealth("https://store.example"), undefined, address);
  }
});

test("a route has one name in all languages", () => {
  assert.deepEqual(["/", "/de", "/de/news/:slug", "news/:slug", "/zh-cn/*"].map(routeName), ["/", "/", "/news/:slug", "/news/:slug", "/*"]);
});

test("the server sends nothing without a key", async () => {
  const health = new ServerHealth("https://store.example", "");
  health.response("/", 500, 3);
  await health.flush();
  assert.equal(calls.length, 0);
});

for (const locale of LOCALES) {
  test(locale + " explains the choice for this website", async () => {
    const [copy] = Object.values(await import("../app/i18n/pages/" + locale + ".ts")) as PageCopy[];
    assert.match(copy!.dataConsent.site, /cookie|쿠키/i);
    assert.ok(copy!.dataConsent.siteTitle && copy!.dataConsent.siteChoice);
  });
}
