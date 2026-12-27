import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { loader } from "../app/routes/api-checksums.ts";

const version = "0.9.155";
const editor = "BlaziumEditor_v0.9.155_windows.64bit.zip";
const archive = (prefix = "") => ({
  filename: `Blazium_v${version}_${prefix}export_templates.tpz`,
  checksum: { "256": (prefix ? "c" : "b").repeat(64) },
});
const files = () => ({ base: archive(), mono: archive("mono_") });
let metadata = files();
let legacy = false;
let offline = false;
const hits: string[] = [];
mock.method(globalThis, "fetch", async (url: string) => {
  hits.push(url);
  if (url.includes("/catalog/versions/")) {
    const type = url.endsWith("nightly.json") ? "nightly" : "release";
    return Response.json([{ version, version_url: `https://cdn.blazium.app/${type}/${version}/editors.json` }]);
  }
  if (url.endsWith("/editors.json")) return Response.json([{ filename: editor, sha256: "a".repeat(64) }]);
  if (offline) return new Response(null, { status: 503 });
  if (legacy && url.endsWith("/templates.json")) return Response.json([]);
  return Response.json(metadata);
});

const read = (channel = "release", value = version) =>
  loader({ params: { channel, version: value } } as Parameters<typeof loader>[0]);

test("lists the selected editor and both template archives in sha256sum format", async () => {
  const response = await read();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Content-Type"), "text/plain; charset=utf-8");
  assert.deepEqual((await response.text()).trim().split("\n"), [
    "# SHA-256  Blazium release 0.9.155",
    `${"a".repeat(64)}  ${editor}`,
    `${"b".repeat(64)}  ${metadata.base.filename}`,
    `${"c".repeat(64)}  ${metadata.mono.filename}`,
  ]);
});

test("rejects unknown versions and channels without requesting their files", async () => {
  const before = hits.length;
  for (const [channel, value] of [["other", version], ["release", "7.7.7"], ["nightly", "latest"]]) {
    assert.equal((await read(channel, value)).status, 404);
  }
  assert.equal(hits.length, before);
});

test("reads the legacy archive metadata for the selected nightly", async () => {
  legacy = true;
  try {
    assert.match(await (await read("nightly")).text(), /Blazium nightly 0\.9\.155/);
    assert.deepEqual(hits.slice(-2), ["templates", "details"].map(name =>
      `https://cdn.blazium.app/nightly/${version}/${name}.json`));
  } finally {
    legacy = false;
  }
});

test("does not serve an incomplete or mismatched list as a valid checksum file", async () => {
  try {
    metadata.mono.checksum["256"] = "incomplete";
    assert.equal((await read()).status, 503);
    metadata = files();
    metadata.base.filename = "another-release.tpz";
    assert.equal((await read()).status, 503);
    offline = true;
    assert.equal((await read()).status, 503);
  } finally {
    offline = false;
    metadata = files();
  }
});
