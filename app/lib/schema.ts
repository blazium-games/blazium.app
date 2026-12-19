// schema.org (JSON-LD) helpers. Every page gets the site-wide Organization and WebSite
// nodes plus its own WebPage; pages add the nodes that describe what they show
// (the engine, the Hub, the CLI, an article, a visible FAQ, breadcrumbs).
import { LINKS } from "~/data/links";

export const SITE_URL = "https://blazium.app";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ENGINE_ID = `${SITE_URL}/#engine`;
export const HUB_ID = `${SITE_URL}/download/hub#software`;
export const CLI_ID = `${SITE_URL}/download/cli#software`;
export const TOOLCHAIN_ID = `${SITE_URL}/download/toolchain#software`;
export const CRASH_REPORTER_ID = `${SITE_URL}/download/crash-reporter#software`;

export type JsonLd = Record<string, unknown>;

export const LOGO_URL = `${SITE_URL}/images/Brand%20Kit/Logo/PNG/Blazium_Logo.png`;

export function organizationNode(): JsonLd {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Blazium Games",
    alternateName: "Blazium",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 1024, height: 1024 },
    description: "Blazium Games builds Blazium Engine, a free and open-source game engine based on Godot, together with its community.",
    email: "business@divine.games",
    sameAs: [
      LINKS.github,
      LINKS.engine_repo,
      LINKS.twitter,
      LINKS.youtube,
      LINKS.indiedb,
      LINKS.itchio,
      LINKS.discord,
    ],
  };
}

export function websiteNode(languages: string[]): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Blazium Engine",
    url: SITE_URL,
    inLanguage: languages,
    publisher: { "@id": ORG_ID },
  };
}

export function webPageNode(opts: {
  url: string;
  name: string;
  description: string;
  lang: string;
  type?: string | undefined;
  image?: string | undefined;
  about?: string | undefined;
  breadcrumbId?: string | undefined;
}): JsonLd {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.lang,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    ...(opts.image ? { primaryImageOfPage: { "@type": "ImageObject", url: opts.image } } : {}),
    ...(opts.about ? { about: { "@id": opts.about } } : {}),
    ...(opts.breadcrumbId ? { breadcrumb: { "@id": opts.breadcrumbId } } : {}),
  };
}

export function breadcrumbNode(url: string, items: { name: string; url: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqNode(url: string, items: { q: string; a: string }[]): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

const FREE_OFFER = { "@type": "Offer", price: "0", priceCurrency: "USD" };

export function engineNode(opts: { description: string; version?: string | undefined; screenshot?: string | undefined }): JsonLd {
  return {
    "@type": "SoftwareApplication",
    "@id": ENGINE_ID,
    name: "Blazium Engine",
    alternateName: "Blazium Game Engine",
    description: opts.description,
    url: SITE_URL,
    downloadUrl: `${SITE_URL}/download`,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Game engine",
    operatingSystem: "Windows, Linux, Android, Web",
    ...(opts.version ? { softwareVersion: opts.version } : {}),
    ...(opts.screenshot ? { screenshot: opts.screenshot } : {}),
    isAccessibleForFree: true,
    license: "https://opensource.org/licenses/MIT",
    offers: FREE_OFFER,
    codeRepository: LINKS.engine_repo,
    isBasedOn: "https://godotengine.org",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function toolNode(opts: {
  id: string;
  name: string;
  description: string;
  url: string;
  repo: string;
  version?: string | undefined;
  released?: string | undefined;
  operatingSystem: string;
  screenshots?: string[] | undefined;
  video?: { name: string; description: string; contentUrl: string; thumbnailUrl: string; uploadDate?: string | undefined } | undefined;
  features?: string[] | undefined;
  /** SPDX licence URL; null leaves the licence and the free offer out. Default MIT. */
  license?: string | null | undefined;
}): JsonLd {
  const license = opts.license === undefined ? "https://opensource.org/licenses/MIT" : opts.license;
  return {
    "@type": "SoftwareApplication",
    "@id": opts.id,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    downloadUrl: opts.url,
    applicationCategory: "DeveloperApplication",
    operatingSystem: opts.operatingSystem,
    ...(opts.version ? { softwareVersion: opts.version } : {}),
    ...(opts.released ? { dateModified: opts.released } : {}),
    ...(opts.screenshots?.length ? { screenshot: opts.screenshots } : {}),
    ...(opts.features?.length ? { featureList: opts.features } : {}),
    ...(opts.video ? { video: { "@type": "VideoObject", ...opts.video } } : {}),
    ...(license ? { isAccessibleForFree: true, license, offers: FREE_OFFER } : {}),
    codeRepository: opts.repo,
    isPartOf: { "@id": ENGINE_ID },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function articleNode(opts: {
  url: string;
  title: string;
  description: string;
  image?: string | undefined;
  author?: string | undefined;
  date?: string | undefined;
  lang: string;
}): JsonLd {
  const date = opts.date && !Number.isNaN(new Date(opts.date).getTime()) ? new Date(opts.date).toISOString() : undefined;
  return {
    "@type": "NewsArticle",
    "@id": `${opts.url}#article`,
    headline: opts.title.slice(0, 110),
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: { "@id": `${opts.url}#webpage` },
    ...(opts.image ? { image: [opts.image] } : {}),
    ...(date ? { datePublished: date, dateModified: date } : {}),
    author: opts.author ? { "@type": "Person", name: opts.author } : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: { "@id": ENGINE_ID },
  };
}
