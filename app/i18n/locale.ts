export const LOCALES = [
  "en",
  "ja",
  "zh-cn",
  "ko",
  "ru",
  "uk",
  "es-mx",
  "es-es",
  "pt-br",
  "de",
  "fr",
  "pl",
  "zh-tw",
  "vi",
  "tl",
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export type LocaleMeta = {
  id: Locale;
  htmlLang: string;
  ogLocale: string;
  intl: string;
  label: string;
  fontHref?: string;
};

function noto(family: string) {
  return `https://fonts.googleapis.com/css2?family=${family}:wght@400;500;600;700&display=swap`;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { id: "en", htmlLang: "en", ogLocale: "en_US", intl: "en-US", label: "English" },
  ja: { id: "ja", htmlLang: "ja", ogLocale: "ja_JP", intl: "ja-JP", label: "日本語", fontHref: noto("Noto+Sans+JP") },
  "zh-cn": { id: "zh-cn", htmlLang: "zh-Hans", ogLocale: "zh_CN", intl: "zh-CN", label: "中文（简体）", fontHref: noto("Noto+Sans+SC") },
  ko: { id: "ko", htmlLang: "ko", ogLocale: "ko_KR", intl: "ko-KR", label: "한국어", fontHref: noto("Noto+Sans+KR") },
  ru: { id: "ru", htmlLang: "ru", ogLocale: "ru_RU", intl: "ru-RU", label: "Русский" },
  uk: { id: "uk", htmlLang: "uk", ogLocale: "uk_UA", intl: "uk-UA", label: "Українська" },
  "es-mx": { id: "es-mx", htmlLang: "es-MX", ogLocale: "es_MX", intl: "es-MX", label: "Español (México)" },
  "es-es": { id: "es-es", htmlLang: "es-ES", ogLocale: "es_ES", intl: "es-ES", label: "Español (España)" },
  "pt-br": { id: "pt-br", htmlLang: "pt-BR", ogLocale: "pt_BR", intl: "pt-BR", label: "Português (Brasil)" },
  de: { id: "de", htmlLang: "de", ogLocale: "de_DE", intl: "de-DE", label: "Deutsch" },
  fr: { id: "fr", htmlLang: "fr", ogLocale: "fr_FR", intl: "fr-FR", label: "Français" },
  pl: { id: "pl", htmlLang: "pl", ogLocale: "pl_PL", intl: "pl-PL", label: "Polski" },
  "zh-tw": { id: "zh-tw", htmlLang: "zh-Hant", ogLocale: "zh_TW", intl: "zh-TW", label: "中文（繁體）", fontHref: noto("Noto+Sans+TC") },
  vi: { id: "vi", htmlLang: "vi", ogLocale: "vi_VN", intl: "vi-VN", label: "Tiếng Việt" },
  tl: { id: "tl", htmlLang: "tl", ogLocale: "tl_PH", intl: "tl-PH", label: "Tagalog" },
};

const LOCALE_COOKIE = "blazium_locale";

const PREFIXES = LOCALES
  .filter((locale) => locale !== DEFAULT_LOCALE)
  .slice()
  .sort((a, b) => b.length - a.length);

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function localeFromPathname(pathname: string): Locale {
  for (const locale of PREFIXES) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) return locale;
  }
  return DEFAULT_LOCALE;
}

export function stripLocale(pathname: string): string {
  for (const locale of PREFIXES) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) {
      const bare = pathname.slice(locale.length + 1);
      return bare.startsWith("/") ? bare : `/${bare}`;
    }
  }
  return pathname || "/";
}

export function localePath(barePath: string, locale: Locale): string {
  const bare = barePath.startsWith("/") ? barePath : `/${barePath}`;
  if (locale === DEFAULT_LOCALE) return bare || "/";
  return bare === "/" ? `/${locale}` : `/${locale}${bare}`;
}

export function localizePath(path: string, locale: Locale): string {
  if (path.startsWith("#") || path.startsWith("mailto:") || path.startsWith("tel:")) return path;
  if (!path.startsWith("/") || path.startsWith("//")) return path;

  const hashAt = path.indexOf("#");
  const hash = hashAt >= 0 ? path.slice(hashAt) : "";
  const beforeHash = hashAt >= 0 ? path.slice(0, hashAt) : path;
  const queryAt = beforeHash.indexOf("?");
  const search = queryAt >= 0 ? beforeHash.slice(queryAt) : "";
  const pathname = queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash;
  const bare = stripLocale(pathname || "/");
  return `${localePath(bare, locale)}${search}${hash}`;
}

export function alternatePaths(pathname: string): Record<Locale, string> {
  const bare = stripLocale(pathname);
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, localePath(bare, locale)]),
  ) as Record<Locale, string>;
}

export function readLocaleCookie(header: string | null): Locale | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    const key = part.slice(0, eq).trim();
    const value = part.slice(eq + 1).trim();
    if (key === LOCALE_COOKIE && isLocale(value)) return value;
  }
  return null;
}

export function localeCookie(locale: Locale): string {
  return `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

function localeFromLanguageTag(tag: string): Locale | null {
  const t = tag.toLowerCase();
  if (t === "zh-tw" || t === "zh-hk" || t === "zh-mo" || t.startsWith("zh-hant")) return "zh-tw";
  if (t === "zh" || t === "zh-cn" || t === "zh-sg" || t.startsWith("zh-hans") || t.startsWith("zh-cn")) return "zh-cn";
  if (t === "es-mx" || t.startsWith("es-mx") || t === "es-419") return "es-mx";
  if (t === "es" || t.startsWith("es-es")) return "es-es";
  if (t.startsWith("es-")) return "es-mx";
  if (t === "pt" || t.startsWith("pt-")) return "pt-br";
  if (t === "tl" || t === "fil" || t.startsWith("tl-") || t.startsWith("fil-")) return "tl";
  if (t === "ja" || t.startsWith("ja-")) return "ja";
  if (t === "ko" || t.startsWith("ko-")) return "ko";
  if (t === "ru" || t.startsWith("ru-")) return "ru";
  if (t === "uk" || t.startsWith("uk-")) return "uk";
  if (t === "de" || t.startsWith("de-")) return "de";
  if (t === "fr" || t.startsWith("fr-")) return "fr";
  if (t === "pl" || t.startsWith("pl-")) return "pl";
  if (t === "vi" || t.startsWith("vi-")) return "vi";
  if (t === "en" || t.startsWith("en-")) return "en";
  return null;
}

export function localeFromAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null;

  const ranked = header.split(",").map((part) => {
    const [tagRaw, ...params] = part.trim().split(";");
    const tag = (tagRaw ?? "").trim().toLowerCase();
    let quality = 1;
    for (const param of params) {
      const [key, value] = param.trim().split("=");
      if (key?.trim() === "q") {
        const parsed = Number(value);
        if (!Number.isNaN(parsed)) quality = parsed;
      }
    }
    return { tag, quality };
  }).filter((item) => item.tag.length > 0 && item.quality > 0);

  ranked.sort((a, b) => b.quality - a.quality);
  for (const item of ranked) {
    const locale = localeFromLanguageTag(item.tag);
    if (locale) return locale;
  }
  return null;
}

export function preferredLocale(cookieHeader: string | null, acceptLanguage: string | null): Locale {
  return readLocaleCookie(cookieHeader) ?? localeFromAcceptLanguage(acceptLanguage) ?? DEFAULT_LOCALE;
}

/** Prefix same-site hrefs in trusted article HTML for the active locale. */
export function localizeHtmlHrefs(html: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return html;
  return html.replaceAll(/href=(["'])\/(?!\/)/g, `href=$1/${locale}/`);
}
