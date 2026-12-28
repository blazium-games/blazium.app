import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

test("no page loads a font from another host", () => {
  const files = readdirSync("app", { recursive: true, encoding: "utf8" }).filter(file => /\.(tsx?|css)$/.test(file));
  assert.ok(files.length > 50);
  for (const file of files) {
    assert.doesNotMatch(readFileSync("app/" + file, "utf8"), /fonts\.(googleapis|gstatic)\.com|@import\s+url\(["']?https?:/, file);
  }
});

test("the fonts are served with their licences", () => {
  for (const name of ["inter", "roboto", "noto-sans-cjk"]) {
    const file = "public/licenses/" + name + ".txt";
    assert.ok(existsSync(file), file);
    assert.match(readFileSync(file, "utf8"), /SIL Open Font License, Version 1\.1/);
  }
});
