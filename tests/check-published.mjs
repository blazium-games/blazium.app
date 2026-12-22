// Run after deployment with --all or against a local production build with --local.
import { setTimeout as wait } from "node:timers/promises";
import { createHash } from "node:crypto";
import { localeFromPathname } from "../app/i18n/locale.ts";
import { markdownPaths } from "../app/lib/markdownPaths.ts";
import { findPublicationLeaks } from "../app/lib/siteUrl.ts";
const origin = "https://blazium.app";
const checkAll = process.argv.includes("--all");
const local = process.argv.includes("--local");
const target = local ? "http://127.0.0.1:5401" : origin;

async function read(url, expected = "text/html") {
  const parsed = new URL(url, origin);
  if (parsed.origin !== origin) throw new Error("Unexpected host " + parsed.origin);
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(target + parsed.pathname, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const type = res.headers.get("content-type")?.split(";")[0];
      if (expected && type !== expected) throw new Error("Expected " + expected + " but received " + type);
      const body = await res.text();
      if (!body.trim() || (expected !== "text/html" && /^(?:<!doctype html|<html)/i.test(body.trim()))) throw new Error("Missing or HTML response");
      return body;
    } catch (error) {
      if (attempt === 3) throw new Error(url + " " + error.message);
      await wait(2500 * attempt);
    }
  }
}
const markdown = new Set();
function inspect(html, url) {
  const data = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!data.length) throw new Error(url + " has no structured data");
  for (const match of data) JSON.parse(match[1]);
  const alternates = [...html.matchAll(/<link\b(?=[^>]*rel="alternate")(?=[^>]*type="text\/markdown")[^>]*\bhref="([^"]+)"/gi)];
  if (alternates.length !== 1) throw new Error(url + " must link to exactly one Markdown page");
  markdown.add(alternates[0][1]);
  if (findPublicationLeaks(html).length) throw new Error(url + " contains a local address");
  for (const [key, re] of [
    ["canonical", /<link\b(?=[^>]*\brel="canonical")[^>]*\bhref="([^"]+)"/gi],
    ["og:url", /<meta\b(?=[^>]*\bproperty="og:url")[^>]*\bcontent="([^"]+)"/gi],
  ]) {
    const values = Array.from(html.matchAll(re), match => match[1]);
    if (values.length !== 1 || values[0] !== url) throw new Error(url + " has incorrect " + key);
  }
}
const robots = await read("/robots.txt", "text/plain");
if (!robots.includes(origin + "/sitemap.xml")) throw new Error("robots.txt does not name the sitemap");
const xml = await read("/sitemap.xml", "text/xml");
const short = await read("/llms.txt", "text/plain");
const full = await read("/llms-full.txt", "text/plain");
if (!short.includes(origin + "/llms-full.txt") || findPublicationLeaks(short + full).length) {
  throw new Error("Missing discovery link or local address in agent pages");
}
for (const name of markdownPaths) {
  const path = name === "index.md" ? "/" : "/" + name.slice(0, -3);
  if (!full.includes("[Original page](" + origin + path + ")")) throw new Error("Missing page in llms-full.txt " + name);
}
const catalog = JSON.parse(await read("/.well-known/ai-catalog.json", "application/json"));
if (!catalog.entries.some(e => e.url === origin + "/.well-known/agent-skills/index.json")) throw new Error("Missing engine skills");
const { skills } = JSON.parse(await read("/.well-known/agent-skills/index.json", "application/json"));
for (const name of ["blazium-mcp", "blazium-game-mcp"]) {
  const item = skills.find(s => s.name === name);
  if (!item) throw new Error("Missing " + name);
  const bytes = await read(item.url, null);
  if (item.digest !== "sha256:" + createHash("sha256").update(bytes).digest("hex")) throw new Error("Wrong skill digest " + name);
}

const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!urls.includes(origin + "/features") || !urls.some(u => u.includes("/news/"))) {
  throw new Error("Sitemap missing features or news");
}
async function each(items, inspectItem) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (queue.length) {
      const item = queue.shift();
      await inspectItem(item);
      if (!local) await wait(350);
    }
  }));
}

const selected = urls.filter(url => {
  const { origin: host, pathname } = new URL(url);
  if (host !== origin) throw new Error("Unexpected sitemap host");
  return checkAll || localeFromPathname(pathname) === "en" || pathname === "/de/features";
});
await each(selected, async url => inspect(await read(url), url));
for (const name of markdownPaths) {
  if (!markdown.has(origin + "/" + name)) throw new Error("Unlinked English page " + name);
}
await each(markdown, async url => {
  const source = await read(url, "text/markdown");
  if (findPublicationLeaks(source).length) throw new Error("Local address in " + url);
});
console.log("Verified " + selected.length + " pages, " + markdown.size + " Markdown documents and both discovery indexes.");
