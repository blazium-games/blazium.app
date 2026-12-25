import assert from "node:assert/strict";
import { mock, test } from "node:test";

const CATALOG = "https://cdn.blazium.app/catalog/versions/";
let versions = ["0.9.83"];
let failing = false;

mock.timers.enable({ apis: ["Date"], now: 1_000_000_000 });
mock.method(globalThis, "fetch", async (url: string) => {
  if (failing) return new Response("", { status: 503 });
  if (url.startsWith(CATALOG)) {
    return Response.json(versions.map((version) => ({ version, version_url: `https://cdn.test/${version}` })));
  }
  const version = url.split("/").pop();
  return Response.json(["windows.arm64", "web"].map((os) => ({ filename: `BlaziumEditor_v${version}_${os}.zip` })));
});

const { getBuildsData, getVersions } = await import("../app/components/builds_data.server.ts");
const settle = () => new Promise((resolve) => setImmediate(resolve));
const releases = async () => getVersions(await getBuildsData(), "release");

test("a new release shows up after ten minutes, and a failed update keeps the old list", async () => {
  assert.deepEqual(await releases(), ["0.9.83"]);

  versions = ["0.9.83", "0.9.125"];
  mock.timers.tick(9 * 60_000);
  assert.deepEqual(await releases(), ["0.9.83"]);

  mock.timers.tick(2 * 60_000);
  await releases();
  await settle();
  assert.deepEqual(await releases(), ["0.9.125", "0.9.83"]);

  failing = true;
  mock.timers.tick(11 * 60_000);
  await releases();
  await settle();
  assert.deepEqual(await releases(), ["0.9.125", "0.9.83"]);

  failing = false;
  versions = ["0.9.126"];
  mock.timers.tick(61_000);
  await releases();
  await settle();
  assert.deepEqual(await releases(), ["0.9.126"]);
});

test("the web editor is not offered", async () => {
  const data = JSON.stringify(await getBuildsData());
  assert.match(data, /windows\.arm64/);
  assert.doesNotMatch(data, /_web\.zip/);
});
