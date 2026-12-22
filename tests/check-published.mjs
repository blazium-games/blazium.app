// Run after deployment. The normal check covers all English URLs, including
// every prerendered page, plus a translated control. Use --all for a full crawl.
import { setTimeout as wait } from "node:timers/promises";
import { findLocalUrls } from "../app/lib/siteUrl.ts";
const origin = "https://blazium.app";
const checkAll = process.argv.includes("--all");
async function read(url) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.text();
    } catch (error) {
      if (attempt === 3) throw new Error(url + " " + error.message);
      await wait(2500 * attempt);
    }
  }
}
function inspect(html, url) {
  if (findLocalUrls(html).length) throw new Error(url + " contains a local address");
  for (const [key, re] of [
    ["canonical", /<link\b(?=[^>]*\brel="canonical")[^>]*\bhref="([^"]+)"/gi],
    ["og:url", /<meta\b(?=[^>]*\bproperty="og:url")[^>]*\bcontent="([^"]+)"/gi],
  ]) {
    const values = Array.from(html.matchAll(re), match => match[1]);
    if (values.length !== 1 || values[0] !== url) throw new Error(url + " has incorrect " + key);
  }
}
const xml = await read(origin + "/sitemap.xml");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!urls.includes(origin + "/features") || !urls.some(u => u.includes("/news/"))) {
  throw new Error("Sitemap missing features or news");
}
let count = 0;
for (const url of urls) {
  const { origin: host, pathname } = new URL(url);
  if (host !== origin) throw new Error("Unexpected sitemap host");
  if (!checkAll && /^\/[a-z]{2}(?:-[a-z]+)?(?:\/|$)/.test(pathname) && pathname !== "/de/features") continue;
  inspect(await read(url), url);
  count++;
  await wait(300);
}
console.log("Verified " + count + " published pages against sitemap URLs.");
