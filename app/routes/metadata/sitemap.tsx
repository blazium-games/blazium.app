import type { Route } from "../metadata/+types/sitemap";
import { loadArticles } from "~/lib/articlesRss";
import { LOCALE_META, LOCALES, localePath } from "~/i18n/locale";

type sitemapFreq = (
  "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never"
);

type sitemapURL = {
  loc: string;
  lastmod?: string;
  changefreq?: sitemapFreq;
  priority?: number;
}

const urls: sitemapURL[] = [{
  loc: "/",
  changefreq: "yearly",
  priority: 1.0,
}, {
  loc: "/features",
  changefreq: "monthly",
  priority: 0.9,
}, {
  loc: "/download",
  changefreq: "monthly",
  priority: 0.9,
}, {
  loc: "/download/editor",
  changefreq: "weekly",
  priority: 0.8,
}, {
  loc: "/download/hub",
  changefreq: "weekly",
  priority: 0.8,
}, {
  loc: "/download/cli",
  changefreq: "weekly",
  priority: 0.8,
}, {
  loc: "/news",
  changefreq: "weekly",
  priority: 0.8,
}, {
  loc: "/changelog",
  changefreq: "weekly",
  priority: 0.7,
}, {
  loc: "/developers",
  changefreq: "monthly",
  priority: 0.7,
}, {
  loc: "/sponsors",
  changefreq: "yearly",
  priority: 0.7,
}, {
  loc: "/brand-kit",
  changefreq: "yearly",
  priority: 0.6,
}, {
  loc: "/llms.txt",
  changefreq: "monthly",
  priority: 0.9,
}, {
  loc: "/sitemap.xml",
  changefreq: "monthly",
  priority: 0.9,
}, {
  loc: "/humans.txt",
  changefreq: "monthly",
  priority: 0.9,
}];

const UNLOCALIZED = new Set(["/llms.txt", "/sitemap.xml", "/humans.txt"]);

function alternates(loc: string) {
  const links = LOCALES.map((locale) =>
    `<xhtml:link rel="alternate" hreflang="${LOCALE_META[locale].htmlLang}" href="https://blazium.app${localePath(loc, locale)}" />`
  ).join("");
  return links + `<xhtml:link rel="alternate" hreflang="x-default" href="https://blazium.app${loc}" />`;
}

function urlEntry(loc: string, url: sitemapURL, withAlternates: boolean) {
  let content = "<url>";
  content += `<loc>https://blazium.app${loc}</loc>`;
  if (url.lastmod) content += `<lastmod>${url.lastmod}</lastmod>`;
  if (url.changefreq) content += `<changefreq>${url.changefreq}</changefreq>`;
  if (url.priority) content += `<priority>${url.priority.toFixed(2)}</priority>`;
  if (withAlternates) content += alternates(url.loc);
  content += "</url>";
  return content;
}

function makeurl(url: sitemapURL) {
  const localized = !UNLOCALIZED.has(url.loc);
  if (!localized) return urlEntry(url.loc, url, false);
  return LOCALES.map((locale) => urlEntry(localePath(url.loc, locale), url, true)).join("");
}

export async function loader({ }: Route.LoaderArgs) {
  const index = await loadArticles();
  const news = (index?.items ?? []).map(entry => {
    const published = new Date(entry.date);
    const url: sitemapURL = {
      loc: `/news/${entry.slug}`,
    };
    if (!Number.isNaN(published.getTime())) {
      url.lastmod = published.toISOString().slice(0, 10);
    }
    return makeurl(url);
  }).join("");

  const content = 
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(url => makeurl(url)).join("")}
${news}
</urlset>
`

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
    },
  });
}