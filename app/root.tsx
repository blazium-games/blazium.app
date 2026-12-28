import type { Route } from "./+types/root";
import "./app.css";
import notoJp from "@fontsource-variable/noto-sans-jp/index.css?url";
import notoKr from "@fontsource-variable/noto-sans-kr/index.css?url";
import notoSc from "@fontsource-variable/noto-sans-sc/index.css?url";
import notoTc from "@fontsource-variable/noto-sans-tc/index.css?url";
import {
  isRouteErrorResponse,
  Links,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import { useEffect } from "react";
import { isbot } from "isbot";
import { publicAsset } from "~/lib/publicAsset";
import { LOCALE_META, LOCALES, localeFromPathname, localizePath, type Locale } from "~/i18n/locale";
import { pageUrls, SITE_ORIGIN } from "~/lib/siteUrl";
import { markdownPaths } from "~/lib/markdownPaths";
import { PageReport } from "comps/PageReport";
import style from "css/404.module.css";
import { messages } from "~/i18n/messages";
import { startSiteHealth } from "~/lib/siteHealth";
import { routeName, siteHealth } from "~/lib/siteHealth.server";

// Only these languages load a font of their own.
const FONTS: Partial<Record<Locale, string>> = { ja: notoJp, ko: notoKr, "zh-cn": notoSc, "zh-tw": notoTc };

// Before hydration, so hydration errors are seen too. Left out of the build while unset.
const pageHealth = typeof window !== "undefined" && import.meta.env.VITE_PAGE_HEALTH_URL
  ? startSiteHealth(import.meta.env.VITE_PAGE_HEALTH_URL)
  : undefined;

// Time until the answer starts, by route.
export const middleware: Route.MiddlewareFunction[] = [
  async ({ pattern }, next) => {
    const began = performance.now();
    const response = await next();
    siteHealth.response(routeName(pattern), response.status, performance.now() - began);
    return response;
  },
];

export default ({ loaderData }: Route.ComponentProps) => {
  const locale = loaderData.locale;
  const meta = LOCALE_META[locale];
  const { pathname, search } = useLocation();
  useEffect(() => { pageHealth?.check(); }, [pathname, search]);
  return (
    <html lang={meta.htmlLang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="creator" content="Nicholas Santos Shiden (sshiiden)" />
        <meta name="publisher" content="Blazium Games" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta name="application-name" content="Blazium Game Engine" />
        <meta property="og:site_name" content="Blazium Engine" />
        <meta property="og:locale" content={meta.ogLocale} />
        {LOCALES.filter((code) => code !== locale).map((code) => (
          <meta key={code} property="og:locale:alternate" content={LOCALE_META[code].ogLocale} />
        ))}
        <meta property="og:url" content={loaderData.url} />
        <meta name="twitter:url" content={loaderData.url} />
        <meta name="twitter:creator" content="@BlaziumGames" />
        <meta name="theme-color" content="#140c25" />
        <link rel="icon" href={publicAsset("/favicon.ico")} sizes="any" />
        <link rel="icon" href={publicAsset("/images/Brand Kit/Logo/SVG/Blazium_Logo.svg")} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={publicAsset("/images/Brand Kit/Logo/PNG/Blazium_Logo.png")} />
        <link rel="alternate" type="application/rss+xml" title="Blazium Engine news" href="https://cdn.blazium.app/articles/rss.xml" />
        <link rel="canonical" href={loaderData.url} />
        {loaderData.markdown && (
          <link rel="alternate" type="text/markdown" hrefLang="en" href={loaderData.markdown} />
        )}
        {LOCALES.map((code) => (
          <link key={code} rel="alternate" hrefLang={LOCALE_META[code].htmlLang} href={loaderData.alternates[code]} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={loaderData.alternates.en} />
        {FONTS[locale] && <link rel="stylesheet" href={FONTS[locale]} />}
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function loader({ request }: Route.LoaderArgs) {
  // Never derive public URLs from the request host: prerender requests are
  // http://localhost:<port>/<base>/<page>.data. See ~/lib/siteUrl.
  const { locale, url, alternates } = pageUrls(new URL(request.url).pathname, import.meta.env.BASE_URL);
  return {
    markdown: markdownUrl(alternates.en),
    isBot: isbot(request.headers.get("user-agent")),
    locale,
    origin: SITE_ORIGIN,
    url,
    alternates,
  };
}

// The readers and original articles currently have one shared Markdown copy.
function markdownUrl(englishUrl: string) {
  const path = new URL(englishUrl).pathname.slice(1);
  const file = (path || "index") + ".md";
  if (markdownPaths.some(name => name === file) || /^news\/[a-z0-9-]+$/i.test(path)) {
    return SITE_ORIGIN + "/" + file;
  }
  return null;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  // React gives an error of a page to this component and not to the window.
  useEffect(() => { pageHealth?.report(error); }, [error]);
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const copy = messages[locale];
  const status = isRouteErrorResponse(error) ? error.status : 500;
  const title = status === 404 ? copy.error.pageNotFound : copy.error.error;
  return (
    <html lang={LOCALE_META[locale].htmlLang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="referrer" content="no-referrer" />
        <title>{title + " · Blazium Engine"}</title>
        <Links />
      </head>
      <body>
        <main className={style["recovery"]}>
          <h1>{status} · {title}</h1>
          <p>{status === 404 ? copy.error.notFoundBody : copy.error.unexpected}</p>
          <a className="button" href={localizePath("/", locale)}>{copy.notFound.home}</a>
          <PageReport status={status} />
        </main>
      </body>
    </html>
  );
}
