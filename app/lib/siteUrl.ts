// Public (absolute) URLs for canonicals, og:url, hreflang alternates, JSON-LD and
// social images. These never come from the incoming request: during prerender the
// request is something like http://localhost:5173/blazium.app/features.data, and
// none of that host, port, basename or ".data" suffix belongs in published HTML.
//
// Everything here is pure (no import.meta.env, no request objects) so it can be
// unit-tested with `node --test` and reused by the build config.
import { LOCALES, localeFromPathname, localePath, stripLocale, type Locale } from "../i18n/locale.ts";

/** The one public origin. Previews (GitHub Pages) also point their canonicals here. */
export const SITE_ORIGIN = "https://blazium.app";

/** "/blazium.app/" → "/blazium.app"; "/" or "" → "". */
export function normalizeBasePath(basePath: string): string {
  const trimmed = basePath.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/** Removes the router basename (the GitHub Pages preview subpath) from a pathname. */
export function stripBasePath(pathname: string, basePath: string): string {
  const base = normalizeBasePath(basePath);
  if (!base) return pathname;
  if (pathname === base) return "/";
  if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length);
  return pathname;
}

/**
 * Turns a request pathname into the site path the sitemap lists:
 * - strips the router basename (preview subpath),
 * - maps single-fetch data requests back to their page ("/_root.data" → "/",
 *   "/features.data" → "/features", "/ja.data" → "/ja"),
 * - collapses duplicate slashes and drops trailing slashes (root stays "/").
 *
 * Only a trailing ".data" segment suffix is removed, so "/news/data-driven" or
 * "/features.md" are left alone.
 */
export function sitePathname(pathname: string, basePath = ""): string {
  let path = (pathname || "/").replace(/\/{2,}/g, "/");
  if (!path.startsWith("/")) path = `/${path}`;
  path = stripBasePath(path, basePath);

  if (path.endsWith("/_.data") || path.endsWith("/_root.data")) {
    path = path.slice(0, path.lastIndexOf("/")) || "/";
  } else if (path.endsWith(".data")) {
    path = path.slice(0, -".data".length) || "/";
  }

  if (path.length > 1) path = path.replace(/\/+$/, "") || "/";
  return path;
}

/** Absolute public URL for a site path. Same shape as the sitemap's <loc>. */
export function siteUrl(path: string): string {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export type PageUrls = {
  locale: Locale;
  /** Canonical / og:url / JSON-LD page URL. */
  url: string;
  /** hreflang alternates, one per locale (x-default uses `en`). */
  alternates: Record<Locale, string>;
};

/** Canonical URL, locale and hreflang alternates for a request pathname. */
export function pageUrls(pathname: string, basePath = ""): PageUrls {
  const path = sitePathname(pathname, basePath);
  const locale = localeFromPathname(path);
  const bare = stripLocale(path);
  return {
    locale,
    url: siteUrl(localePath(bare, locale)),
    alternates: Object.fromEntries(
      LOCALES.map((code) => [code, siteUrl(localePath(bare, code))]),
    ) as Record<Locale, string>,
  };
}

/**
 * Absolute public URL for a file in /public (or an already absolute URL).
 * Accepts "/images/x.png", "images/x.png" or a basename-prefixed
 * "/blazium.app/images/x.png"; the preview subpath is removed because the
 * public URL always points at the live site. Spaces etc. are percent-encoded once.
 */
export function siteAssetUrl(src: string, basePath = ""): string {
  if (!src) return src;
  if (/^https?:\/\//i.test(src)) return src;
  const path = stripBasePath(src.startsWith("/") ? src : `/${src}`, basePath);
  return `${SITE_ORIGIN}${encodeURI(safeDecodeURI(path))}`;
}

function safeDecodeURI(value: string): string {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
}

const LOCAL_URL = /(?:https?:)?\/\/(?:localhost|127(?:\.\d{1,3}){3}|0\.0\.0\.0|\[::1\])(?![\w.-])(?::\d+)?(?:[/?#][^\s"'<>\\]*)?/gi;

/** Every localhost / loopback URL in a document (used to fail production builds). */
export function findLocalUrls(text: string): string[] {
  return [...new Set(text.match(LOCAL_URL) ?? [])];
}

/** The editor address is deliberate in inline code. Metadata and links must still be public. */
export function findPublicationLeaks(text: string): string[] {
  const endpoint = "http://127.0.0.1:6506/mcp";
  return findLocalUrls(text.replaceAll("<code>" + endpoint + "</code>", "").replaceAll("`" + endpoint + "`", ""));
}
