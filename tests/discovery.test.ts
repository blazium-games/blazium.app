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
  for (const path of ["/llms.txt", "/llms-full.txt", "/.well-known/agent-skills/index.json", "/ai-agents.md"]) {
    assert.ok(addresses.has(SITE_ORIGIN + path));
  }
  assert.deepEqual(catalog.entries.filter(e => e.type === "application/mcp-server-card+json").map(e => e.url).sort(), [
    "https://mcp.blazium.games/developer/server-card",
    "https://mcp.blazium.games/player/server-card",
  ]);
});
