import { LINKS } from "../data/links.ts";
import { localeFromPathname, stripLocale } from "../i18n/locale.ts";
import { markdownPaths } from "./markdownPaths.ts";
import { SITE_ORIGIN } from "./siteUrl.ts";

const knownPages = new Set(["/error-test", ...markdownPaths.map(file => file === "index.md" ? "/" : "/" + file.slice(0, -3))]);

/** The public name of a page, the same in every language, or "" for any other address. */
export function publicPageName(pathname: string) {
  const bare = stripLocale(pathname.split(/[?#]/, 1)[0]!.replace(/\/$/, "") || "/");
  return knownPages.has(bare) ? bare : /^\/news\/[^/]+$/.test(bare) ? "/news/[article]" : "";
}

// Only include names from our public route list. Even an article slug or
// an unmatched URL can contain a private token, email or pasted form value.
export function pageReport(pathname: string, status: number) {
  const page = publicPageName(pathname) || "/[unknown]";
  const code = Number.isInteger(status) && status >= 400 && status < 600 ? status : 500;
  const query = new URLSearchParams({
    title: "Blazium Engine website error " + code,
    body: [
      "Page: " + SITE_ORIGIN + page,
      "Language: " + localeFromPathname(pathname),
      "Error: " + code,
      "",
      "What happened? Leave out private details and links with access codes.",
    ].join("\n"),
  });
  return LINKS.website_repo + "/issues/new?" + query;
}
