// Counts what this server answers, by route, and the pages that fail. The same file
// is in games_nginx and blazium.app: change both. It keeps no address, account,
// query or error text: only the route's own pattern, a status class and a time.

const MAX_FAILURES = 50;
const MAX_WINDOWS = 200; // the most that one request to the metrics store may hold
const MAX_WAITING = 5;

type Times = { route: string; status: string; count: number; sum: number; min: number; max: number; buckets: Map<number, number> };
type Failure = { type: string; file?: string; line?: number; function: string; stack: object[]; scene: string; count: number };
type Batch = { path: string; build: string; body: string };

const newID = () => crypto.randomUUID().replaceAll("-", "");
// The histogram buckets of the metrics store, eight for each doubling.
const bucketOf = (value: number) => value > 0 ? Math.min(Math.max(Math.ceil((Math.log2(value) + 10) * 8), 0), 400) : 0;

/** Our own files in a server stack, newest call first. */
export function serverFrames(stack: string) {
  return stack.split("\n").flatMap(row => {
    const [, name = "", file, line, column] = /^\s+at (?:(?:async )?(?:new )?([\w$.]{1,128}) \()?.*?[\\/]build[\\/](server[\\/](?:[\w.-]+[\\/])*[\w.-]+\.js):(\d+):(\d+)\)?$/.exec(row) || [];
    return file ? [{ file: "res://" + file.replaceAll("\\", "/"), line: Number(line), column: Number(column), function: name }] : [];
  }).slice(0, 15);
}

/** Sends nothing and keeps nothing without a server key. */
export class ServerHealth {
  /** The deploy: React Router's hash of this build's files. */
  release = "";
  /** Reads the packed source maps of this build (scripts/source-maps.mjs). They are sent once and make stacks readable for staff. */
  sourceMaps: (() => Promise<Uint8Array<ArrayBuffer>>) | undefined;
  private times = new Map<string, Times>();
  private failures = new Map<string, Failure>();
  private waiting: Batch[] = [];
  private since = Date.now();
  readonly on: boolean;
  private api: string;
  private key: string;

  constructor(api: string, key: string, every = 60_000) {
    this.api = api;
    this.key = key;
    this.on = !!(api && key);
    if (this.on) setInterval(() => void this.flush(), every).unref();
  }

  response(route: string, code: number, ms: number) {
    if (!this.on) return;
    const status = `${Math.floor(code / 100)}xx`;
    const id = `${status} ${route}`;
    const known = this.times.get(id) || { route, status, count: 0, sum: 0, min: Infinity, max: 0, buckets: new Map() };
    const value = Math.round(ms * 10) / 10;
    known.count++;
    known.sum += value;
    known.min = Math.min(known.min, value);
    known.max = Math.max(known.max, value);
    known.buckets.set(bucketOf(value), (known.buckets.get(bucketOf(value)) || 0) + 1);
    this.times.set(id, known);
  }

  /** The error text stays out: it can quote a visitor. */
  failure(route: string, error: unknown) {
    if (!this.on) return;
    const known = error instanceof Error;
    const stack = known ? serverFrames(String(error.stack || "").replace(error.message, "")) : [];
    const type = known && /^(?:[A-Z]+[a-z]+){0,3}Error$/.test(error.name) ? error.name : "Error";
    const id = JSON.stringify([type, route, stack]);
    const before = this.failures.get(id);
    if (before) before.count++;
    else if (this.failures.size < MAX_FAILURES) {
      const top = stack[0];
      this.failures.set(id, { type, ...top && { file: top.file, line: top.line }, function: top?.function || route, stack, scene: "res:/" + route, count: 1 });
    }
  }

  private async sendSourceMaps() {
    const read = this.sourceMaps;
    if (!read || !this.release) return;
    this.sourceMaps = undefined;
    const body = await read().catch(() => undefined);
    if (!body) return; // A build without maps.
    const status = await this.send("source-maps", this.release, "application/gzip", body);
    if (status === 0 || status === 429 || status >= 500) this.sourceMaps = read;
    else if (status >= 400) console.error(`site health: the store refused the source maps (${status})`);
  }

  private send(path: string, build: string, type: string, body: BodyInit) {
    return fetch(`${this.api}/server/${path}`, {
      method: "POST",
      redirect: "error", // a redirect would take the key along
      headers: { "Content-Type": type, "X-Server-Key": this.key, "X-Build-Id": build },
      body,
      signal: AbortSignal.timeout(10_000),
    }).then(answer => answer.status, () => 0);
  }

  async flush() {
    if (!this.on) return;
    const [start, end] = [this.since / 1000, Date.now() / 1000];
    this.since = Date.now();
    const windows = [...this.times.values()].map(({ route, status, buckets, ...times }) => ({
      id: newID(), name: "server.response", type: "distribution", unit: "ms", start, end, scene: route, attributes: { status },
      ...times, buckets: [...buckets],
    }));
    this.times.clear();
    const add = (path: string, body: object) => this.waiting.push({ path, build: this.release || "unknown", body: JSON.stringify(body) });
    for (let i = 0; i < windows.length; i += MAX_WINDOWS) add("metrics", { windows: windows.slice(i, i + MAX_WINDOWS) });
    if (this.failures.size) add("errors", { id: newID(), errors: [...this.failures.values()] });
    this.failures.clear();
    // Ids make a second try safe. What the store cannot take for minutes is lost.
    const batches = this.waiting.splice(0).slice(-MAX_WAITING);
    for (const batch of batches) {
      const status = await this.send(batch.path, batch.build, "application/json", batch.body);
      if (status === 0 || status === 429 || status >= 500) this.waiting.push(batch);
      else if (status >= 400) console.error(`site health: the store refused ${batch.path} (${status})`);
    }
    await this.sendSourceMaps();
  }
}
