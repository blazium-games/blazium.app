// Render the same localized page set as the sitemap, including pages that
// aren't prerendered by the Pages preview. Keep external services out of CI.
import { createRequestHandler } from "react-router";
import { LOCALES, localeFromPathname } from "../app/i18n/locale.ts";

// The changelog loader requires a successful response even with an empty catalog.
globalThis.fetch = async input => {
  const path = new URL(input.url ?? input).pathname;
  if (path.endsWith("/changelog.txt")) return new Response("");
  if (path.startsWith("/catalog/versions/")) return Response.json([]);
  return new Response(null, { status: 503 });
};
const build = await import("../build/server/index.js");
const render = createRequestHandler(build, "production");
const base = (build.basename || "/").replace(/\/+$/, "");
async function page(path) {
  const response = await render(new Request("https://blazium.app" + base + path));
  if (!response.ok) throw new Error(path + " returned " + response.status);
  return response.text();
}

const sitemap = await page("/sitemap.xml");
const paths = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]).pathname));
const counts = new Map(LOCALES.map(locale => [locale, 0]));
for (const path of paths) {
  const locale = localeFromPathname(path);
  counts.set(locale, counts.get(locale) + 1);
  const html = await page(path);
  // Pass only heading fragments to the HTML parser, never serialized loader data.
  const headings = html.match(/<h[1-6](?:\s[^>]*)?>[\s\S]*?<\/h[1-6]>/gi);
  if (!headings?.length) throw new Error("No headings on " + path);
  process.stdout.write(JSON.stringify({ path, locale, headings }) + "\n");
}
if ([...counts.values()].some(n => n < 19 || n !== counts.get("en"))) {
  throw new Error("Incomplete language coverage " + JSON.stringify(Object.fromEntries(counts)));
}
