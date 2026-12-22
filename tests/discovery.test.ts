import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { markdownPaths } from "../app/lib/markdownPaths.ts";
import { SITE_ORIGIN } from "../app/lib/siteUrl.ts";

const skills: typeof import("../app/data/engineSkills.json") = JSON.parse(readFileSync("app/data/engineSkills.json", "utf8"));
const catalog: typeof import("../public/.well-known/ai-catalog.json") = JSON.parse(readFileSync("public/.well-known/ai-catalog.json", "utf8"));

test("Markdown paths match the public sitemap including the special home path", () => {
  const sitemap = readFileSync("app/routes/metadata/sitemap.tsx", "utf8");
  const urls = [...sitemap.matchAll(/loc: "(\/[^"]*)"/g)].map(match => match[1]);
  assert.deepEqual(markdownPaths.map(path => path === "index.md" ? "/" : "/" + path.slice(0, -3)).sort(), urls.sort());
});

test("engine skills have a pinned source, safe names, unique routes and SHA-256 digests", () => {
  assert.match(skills.revision, /^[a-f0-9]{40}$/);
  const names = new Set(skills.index.skills.map(item => item.name));
  assert.equal(names.size, skills.index.skills.length);
  assert.ok(names.has("blazium-mcp") && names.has("blazium-game-mcp"));
  for (const entry of skills.index.skills) {
    assert.match(entry.name, /^[a-z0-9-]+$/);
    assert.match(entry.digest, /^sha256:[a-f0-9]{64}$/);
    assert.ok(entry.description.trim());
    assert.equal(entry.url, "/.well-known/agent-skills/" + entry.name + "/SKILL.md");
    assert.equal(entry.type, "skill-md");
  }
});

test("discovery points to the engine indexes and distinguishes the hosted platform servers", () => {
  const addresses = new Set(catalog.entries.map(e => e.url));
  assert.equal(addresses.size, catalog.entries.length);
  for (const path of ["/llms.txt", "/llms-full.txt", "/.well-known/agent-skills/index.json", "/ai-agents.md", "/connectors.md"]) {
    assert.ok(addresses.has(SITE_ORIGIN + path));
  }
  assert.deepEqual(catalog.entries.filter(e => e.type === "application/mcp-server-card+json").map(e => e.url).sort(), [
    "https://mcp.blazium.games/developer/server-card",
    "https://mcp.blazium.games/player/server-card",
  ]);
});

test("editor connectors distinguish local clients and cloud-only sessions", () => {
  const { agents, servers } = JSON.parse(readFileSync("app/data/connectors.json", "utf8"));
  assert.equal(servers.editor, "http://127.0.0.1:6506/mcp");
  assert.equal(servers.player, "https://mcp.blazium.games/player");
  assert.equal(servers.developer, "https://mcp.blazium.games/developer");
  assert.equal(new Set(agents.map((a: { id: string }) => a.id)).size, agents.length);
  assert.ok(agents.filter((a: { editorCommand: string }) => a.editorCommand).length >= 19);
  for (const a of agents) {
    assert.match(a.docs, /^https:\/\//);
    assert.match(a.checked, /^\d{4}-\d{2}-\d{2}$/);
    if (!a.editorCommand) {
      assert.equal(a.editorPath, "");
      continue;
    }
    assert.ok(a.editorPath);
    assert.match(a.editorCommand, /^blazium-cli skill mcp-setup --agent [a-z0-9-]+ --scope (project|global)$/);
    assert.ok(a.editorCommand.includes("--agent " + a.id + " "));
  }
});

test("each localized tip set covers every editor profile and the unsupported client", () => {
  const profiles = JSON.parse(readFileSync("app/data/connectors.json", "utf8")).agents;
  const translations = JSON.parse(readFileSync("app/i18n/connectorTips.json", "utf8"));
  for (const locale of Object.keys(translations)) {
    for (const agent of profiles) {
      if (agent.editorCommand || agent.status === "not-supported") assert.ok(translations[locale][agent.id], locale + " / " + agent.id);
    }
  }
});
