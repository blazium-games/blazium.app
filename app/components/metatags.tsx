import { useRouteLoaderData } from "react-router";
import { SITE_ORIGIN, siteAssetUrl } from "~/lib/siteUrl";
import { useI18n } from "~/i18n/use-i18n";
import { LOCALE_META, LOCALES } from "~/i18n/locale";
import {
  breadcrumbNode,
  organizationNode,
  webPageNode,
  websiteNode,
  type JsonLd,
} from "~/lib/schema";

type TagsData = {
  title?: string,
  description?: string,
  keywords?: string,
  author?: string,
  image?: string,
  imageAlt?: string,
  imageWidth?: number,
  imageHeight?: number,
  cardType?: "summary" | "summary_large_image",
  /** "article" for news posts, "website" for everything else. */
  type?: "website" | "article",
  publishedTime?: string,
  /** Keep the page out of search results (404s, error pages). */
  noindex?: boolean,
  /** schema.org WebPage subtype, e.g. "CollectionPage", "AboutPage", "ItemPage". */
  pageType?: string,
  /** The main thing the page is about (an @id from ~/lib/schema). */
  about?: string,
  /** Breadcrumb trail after "Home": [{ name, path }]. */
  breadcrumbs?: { name: string, path: string }[],
  /** Extra JSON-LD nodes for this page. */
  jsonLd?: JsonLd[],
}

export const defaults = {
  title: "Blazium Engine",
  description: "Blazium Engine is a free, open-source game engine based on Godot for making 2D and 3D games and apps, with Steam, Discord, multiplayer, AI-agent and testing tools built in. MIT licensed, no royalties.",
  image: "/images/social.png",
  imageWidth: 1280,
  imageHeight: 640,
} as const;

type RootData = { url: string, origin: string, locale: string };

/**
 * Turns a /public asset path into an absolute https://blazium.app URL, as social cards
 * and JSON-LD require. `origin` is kept for call-site compatibility but the public
 * origin is always SITE_ORIGIN (never the prerender host); the preview subpath is dropped.
 */
export function absoluteUrl(_origin: string, src: string): string {
  return siteAssetUrl(src, import.meta.env.BASE_URL);
}

export function MetaTags({
  title,
  description,
  keywords,
  author,
  image = defaults.image,
  imageAlt,
  imageWidth,
  imageHeight,
  cardType = "summary_large_image",
  type = "website",
  publishedTime,
  noindex = false,
  pageType,
  about,
  breadcrumbs,
  jsonLd = [],
}: TagsData) {
  const { m, p, locale, lp } = useI18n();
  const root = useRouteLoaderData("root") as RootData | undefined;
  const origin = SITE_ORIGIN;
  const url = root?.url ?? `${origin}/`;

  const siteName = p.seo.siteName;
  const pageTitle = title ?? m.meta.title;
  // Brand the tab title, but don't repeat it on pages already named after it.
  const fullTitle = pageTitle.includes("Blazium") ? pageTitle : `${pageTitle} | ${siteName}`;
  const resolvedDescription = description ?? m.meta.description;
  const resolvedKeywords = keywords ?? m.meta.keywords;
  const resolvedAuthor = author ?? m.meta.author;
  const imageUrl = image ? absoluteUrl(origin, image) : "";
  const isDefaultImage = image === defaults.image;
  const width = imageWidth ?? (isDefaultImage ? defaults.imageWidth : undefined);
  const height = imageHeight ?? (isDefaultImage ? defaults.imageHeight : undefined);
  const alt = imageAlt ?? (isDefaultImage ? p.seo.imageAlt : pageTitle);
  const htmlLang = LOCALE_META[locale].htmlLang;

  const crumbs = breadcrumbs?.length
    ? [{ name: p.seo.home, url: `${origin}${lp("/")}` }, ...breadcrumbs.map((b) => ({ name: b.name, url: `${origin}${lp(b.path)}` }))]
    : null;

  const graph: JsonLd[] = noindex ? [] : [
    organizationNode(),
    websiteNode(LOCALES.map((code) => LOCALE_META[code].htmlLang)),
    webPageNode({
      url,
      name: pageTitle,
      description: resolvedDescription,
      lang: htmlLang,
      type: pageType,
      image: imageUrl || undefined,
      about,
      breadcrumbId: crumbs ? `${url}#breadcrumb` : undefined,
    }),
    ...(crumbs ? [breadcrumbNode(url, crumbs)] : []),
    ...jsonLd,
  ];

  return (<>
    <title>{fullTitle}</title>
    <meta name="description" content={resolvedDescription} />
    <meta name="author" content={resolvedAuthor} />
    {resolvedKeywords && <meta name="keywords" content={resolvedKeywords} />}
    <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"} />
    <meta property="og:type" content={type} />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={resolvedDescription} />
    {imageUrl && <meta property="og:image" content={imageUrl} />}
    {imageUrl && <meta property="og:image:alt" content={alt} />}
    {imageUrl && width && <meta property="og:image:width" content={String(width)} />}
    {imageUrl && height && <meta property="og:image:height" content={String(height)} />}
    {type === "article" && publishedTime && <meta property="article:published_time" content={publishedTime} />}
    {type === "article" && author && <meta property="article:author" content={author} />}
    <meta name="twitter:card" content={imageUrl ? cardType : "summary"} />
    <meta name="twitter:site" content="@BlaziumGames" />
    <meta name="twitter:title" content={pageTitle} />
    <meta name="twitter:description" content={resolvedDescription} />
    {imageUrl && <meta name="twitter:image" content={imageUrl} />}
    {imageUrl && <meta name="twitter:image:alt" content={alt} />}
    {graph.length > 0 && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
      />
    )}
  </>);
}
