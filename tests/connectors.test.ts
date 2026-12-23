import assert from "node:assert/strict";
import { test } from "node:test";
import { marked } from "marked";
import { createServer } from "vite";
import { LOCALES } from "../app/i18n/locale.ts";
import { connectors, openCodeFileNote } from "../app/i18n/connectors.ts";

test("OpenCode file selection matches CLI 0.1.36 in every language", () => {
  for (const locale of LOCALES) {
    const v1 = openCodeFileNote(locale, "opencode-v1");
    const v2 = openCodeFileNote(locale, "opencode");
    assert.ok(v1 && v2, locale);
    assert.deepEqual(v1.match(/opencode\.jsonc?/g), ["opencode.jsonc", "opencode.jsonc"], locale);
    assert.deepEqual(v2.match(/opencode\.jsonc?/g), ["opencode.jsonc", "opencode.json"], locale);
    assert.doesNotMatch(v1 + v2, /[{}]/, locale);
    if (locale !== "en") assert.notEqual(connectors[locale].openCodeFile, connectors.en.openCodeFile);
    assert.equal(openCodeFileNote(locale, "zed"), undefined);
  }
});

test("the English connector Markdown renders both OpenCode paths and the correct preference", async () => {
  const server = await createServer({
    configFile: false,
    resolve: { tsconfigPaths: true },
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const route = await server.ssrLoadModule("/app/routes/connectors.tsx");
    const markdown: string = await route["markdown"]();
    const sections = markdown.split(/^### /m);
    for (const [version, id] of [["V1", "opencode-v1"], ["V2", "opencode"]] as const) {
      const section = sections.find(text => text.startsWith("OpenCode " + version + "\n"));
      assert.ok(section, version);
      const html = await marked.parse(section);
      assert.ok(html.includes("--agent " + id + " --scope project"), version);
      assert.ok(html.includes("<code>opencode.jsonc</code> · <code>opencode.json</code>"), version);
      const note = openCodeFileNote("en", id);
      assert.ok(note && html.includes("<p>" + note + "</p>"), version);
    }
  } finally {
    await server.close();
  }
});
