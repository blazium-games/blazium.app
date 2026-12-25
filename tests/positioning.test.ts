import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// Blazium is described as built on Godot. These are the words for "fork" the site used before.
// 分支 and nhánh also mean a git branch, so only their "Godot fork" forms are listed.
const FORK = /\bfork(ed|s)?\b|bifurcaci[oó]n|форк|フォーク|포크|godot 的?分支|godot 的[^。]*分支，|nhánh godot|nhánh[^".]*của Godot/iu;

const languages = readdirSync("app/i18n/pages").filter(name => name !== "index.ts");
const files = [
  ...languages.map(name => `app/i18n/pages/${name}`),
  ...languages.map(name => `app/i18n/messages/${name}`),
  ...readdirSync("app/i18n").filter(name => name.startsWith("features.")).map(name => `app/i18n/${name}`),
  "app/data/features.ts",
  "app/components/metatags.tsx",
  "app/lib/schema.ts",
  "app/routes/metadata/llmstxt.tsx",
  "public/.well-known/ai-catalog.json",
];

test("no language calls Blazium a fork of Godot", () => {
  assert.equal(languages.length, 15);
  for (const file of files) assert.doesNotMatch(readFileSync(file, "utf8"), FORK, file);
});
