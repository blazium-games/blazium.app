import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("robots.txt lets search engines, AI assistants and AI training read the site", () => {
  const lines = readFileSync("public/robots.txt", "utf8").split("\n").filter(line => !line.startsWith("#"));
  // One group for all names: a crawler with a group of its own would ignore the rules of "*".
  const group = lines.slice(0, lines.indexOf(""));
  for (const name of ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Google-Extended", "PerplexityBot", "CCBot"])
    assert.ok(group.includes(`User-agent: ${name}`), name);
  assert.deepEqual(group.slice(-2), ["Content-Signal: search=yes, ai-input=yes, ai-train=yes", "Allow: /"]);
  assert.equal(lines.filter(line => line.startsWith("Disallow")).length, 0);
  assert.ok(lines.includes("Sitemap: https://blazium.app/sitemap.xml"));
});

test("the container build knows the address for page reports", () => {
  const build = readFileSync("Dockerfile", "utf8").split("RUN npm run build")[0] ?? "";
  assert.match(build.slice(build.lastIndexOf("FROM ")), /^ARG VITE_PAGE_HEALTH_URL$/m);
});
