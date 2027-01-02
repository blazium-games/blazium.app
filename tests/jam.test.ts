import assert from "node:assert/strict";
import test from "node:test";
import { JAM_BASE, JAM_SLUG, parseJam } from "../app/lib/jam.ts";
import { loadArticles } from "../app/lib/articlesRss.ts";

test("the Games snapshot supplies plain text and credential-free HTTPS links only", () => {
  const links = ["https://example.com/", "javascript:bad", "https://user@example.com", "//invalid"].map(url => ({ label: "Play", url }));
  const data = { version: 1, slug: JAM_SLUG, updated: "Today", intro: ["a", "b", "c", "d"],
    creators: [{ id: "a", name: "One", detail: "Idea", pitch: "", links }] };
  assert.deepEqual(parseJam(data)?.creators[0]?.links, links.slice(0, 1));
  assert.equal(parseJam({ ...data, version: 2 }), null);
  assert.equal(parseJam({ ...data, slug: "other" }), null);
  assert.equal(parseJam({ ...data, creators: [null] }), null);
});

test("cross-list only the jam article and preserve Engine news if the Games CDN fails", async t => {
  const card = { slug: JAM_SLUG, date: "2027-01-02", title: "Jam", description: "Creators", link: JAM_BASE + "/meta.json" };
  let gamesOnline = true;
  t.mock.method(globalThis, "fetch", async (url: string) => {
    if (url.endsWith("rss.xml")) return new Response("<item><link>https://cdn.blazium.app/articles/engine/meta.json</link><pubDate>2026-12-30</pubDate></item>");
    if (!gamesOnline) throw new Error("offline");
    return Response.json({ items: [{ ...card, slug: "other" }, card] });
  });
  assert.deepEqual((await loadArticles())?.items.map(item => item.slug), [JAM_SLUG, "engine"]);
  gamesOnline = false;
  assert.deepEqual((await loadArticles())?.items.map(item => item.slug), ["engine"]);
});
