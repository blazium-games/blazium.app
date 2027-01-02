import { JAM_SLUG, JAM_BASE } from "./jam.ts";
import type { ArticleIndexData, ArticlesIndex } from "~/types";

export const ARTICLES_RSS_URL = "https://cdn.blazium.app/articles/rss.xml";

function decodeXml(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function tag(block: string, name: string): string {
  const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  if (!match) return "";
  const value = match[1];
  if (value === undefined) return "";
  return decodeXml(value.trim());
}

function slugFromMetaLink(link: string): string {
  return link.match(/\/articles\/([^/]+)\/meta\.json$/)?.[1] ?? "";
}

export function parseArticlesRss(xml: string): ArticlesIndex {
  const items: ArticleIndexData[] = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map((match): ArticleIndexData | null => {
      const block = match[1];
      if (!block) return null;
      const link = tag(block, "link");
      const enclosure = block.match(/<enclosure\b[^>]*\burl="([^"]+)"/)?.[1] ?? "";
      return {
        slug: slugFromMetaLink(link),
        title: tag(block, "title"),
        description: tag(block, "description"),
        cover: decodeXml(enclosure),
        date: tag(block, "pubDate"),
        hosts: [] as ArticleIndexData["hosts"],
        link,
        guid: tag(block, "guid"),
      };
    })
    .filter((item): item is ArticleIndexData => item !== null && item.slug.length > 0);

  return {
    generated_at: tag(xml, "lastBuildDate"),
    count: items.length,
    items,
  };
}

export async function loadArticles(): Promise<ArticlesIndex | null> {
  // Only cross-list the published jam feature. The Games feed has different
  // link conventions, and an outage there must not take down Engine news.
  const [engine, jam] = await Promise.all([
    fetch(ARTICLES_RSS_URL).then(async r => r.ok ? parseArticlesRss(await r.text()) : null).catch(() => null),
    loadJamCard().catch(() => null),
  ]);
  if (!jam || engine?.items.some(item => item.slug === JAM_SLUG)) return engine;
  const items = [...(engine?.items ?? []), jam].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  return { generated_at: engine?.generated_at || jam.date, count: items.length, items };
}

async function loadJamCard(): Promise<ArticleIndexData | null> {
  const res = await fetch("https://cdn.blazium.online/articles/index.json", { signal: AbortSignal.timeout(1800) });
  if (!res.ok) return null;
  const data = await res.json();
  const card = data.items?.find((row: ArticleIndexData) => row.slug === JAM_SLUG);
  if (!card || typeof card.title !== "string" || typeof card.description !== "string"
    || !Number.isFinite(Date.parse(card.date)) || card.link !== JAM_BASE + "/meta.json") return null;
  return { slug: JAM_SLUG, title: card.title, description: card.description, date: card.date,
    cover: JAM_BASE + "/assets/cover.png", link: card.link, guid: card.link, hosts: [] };
}
