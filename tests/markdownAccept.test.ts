import assert from "node:assert/strict";
import { test } from "node:test";
import { markdownFile } from "../server/markdownAccept.mjs";

const routes = { "layout-en": {}, "layout-de": {}, "index.md": {}, "features.md": {}, "download/hub.md": {} };

test("a page has one English Markdown copy in all languages", () => {
  const files = ["/", "/de", "/de/", "/features/", "/de/features", "/download/hub", "/news/a-story", "/de/news/a-story"].map(path => markdownFile(path, routes));
  assert.deepEqual(files, ["index.md", "index.md", "index.md", "features.md", "features.md", "download/hub.md", "news/a-story.md", "news/a-story.md"]);
});

test("everything else has none", () => {
  for (const path of ["/features.md", "/assets/root.js", "/redeem/SECRET", "/news/a/b", "/de/nothing", "/constructor", "//example.org/features"])
    assert.equal(markdownFile(path, routes), "", path);
});
