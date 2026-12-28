import test from "node:test";
import assert from "node:assert/strict";
import { LOCALES } from "../app/i18n/locale.ts";
import type { PageCopy } from "../app/i18n/pages/en.ts";
import { hubAppImage } from "../app/lib/hubAppImage.ts";

const base = "https://cdn.blazium.app/hub/linux/0.1.52/";
const filename = "BlaziumHub-0.1.52-x86_64.AppImage";
const image = {
  platform: "linux", arch: "x86_64", format: "appimage", filename,
  download_url: base + filename, sig_url: base + filename + ".sig",
  sha256: "c".repeat(64), size: 12345, signing: "gpg",
};

test("offers a signed portable build only for the current Hub release", async () => {
  let requested: unknown;
  const result = await hubAppImage("0.1.52", async (url, init) => {
    requested = [url, init?.redirect, !!init?.signal];
    return Response.json(image);
  });
  assert.deepEqual(requested, [base + "appimage.json", "error", true]);
  assert.deepEqual({ ...result, format: "appimage" }, image);
});

test("leaves the installers available on older releases and CDN failures", async () => {
  for (const fetchResult of [
    async () => new Response(null, { status: 404 }),
    async () => new Response("missing JSON"),
    async () => { throw new Error("timeout"); },
  ]) assert.equal(await hubAppImage("0.1.52", fetchResult), null);
  assert.equal(await hubAppImage("0.1.53", async () => Response.json(image)), null);
  let requests = 0;
  await hubAppImage("../0.1.52", async () => { requests++; return Response.json(image); });
  assert.equal(requests, 0);
});

test("rejects mismatched downloads, signatures, architectures and file metadata", async () => {
  for (const change of [
    { platform: "windows" }, { arch: "x86_32" }, { format: "deb" },
    { signing: "" }, { sig_url: image.download_url }, { sha256: "z".repeat(64) },
    { size: 0 }, { size: 1.5 }, { download_url: base + "other.deb" },
    { filename: "wrong.AppImage" }, { sig_url: "https://example.com/other.sig" },
  ]) {
    const item = await hubAppImage("0.1.52", async () => Response.json({ ...image, ...change }));
    assert.equal(item, null, JSON.stringify(change));
  }
});

for (const locale of LOCALES) {
  test(locale + " includes portable instructions and installer details", async () => {
    const catalog = await import("../app/i18n/pages/" + locale + ".ts");
    const [copy] = Object.values(catalog) as PageCopy[];
    assert.ok(copy);
    assert.ok(copy.hub.signature.trim());
    assert.match(copy.hub.portable, /AppImage/);
    assert.ok(copy.hub.faq.some(item => item.a.includes(".deb") && item.a.includes("blazium://")));
  });
}
