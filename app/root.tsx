import type { Route } from "./+types/root";
import "./app.css";
import {
  isRouteErrorResponse,
  Links,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import { isbot } from "isbot";
import { publicAsset } from "~/lib/publicAsset";
import { alternatePaths, LOCALE_META, LOCALES, localeFromPathname, type Locale } from "~/i18n/locale";
import { messages } from "~/i18n/messages";

export default ({ loaderData }: Route.ComponentProps) => {
  const locale = loaderData.locale;
  const meta = LOCALE_META[locale];
  return (
    <html lang={meta.htmlLang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="creator" content="Nicholas Santos Shiden (sshiiden)" />
        <meta name="publisher" content="Blazium Games" />
        <meta name="referrer" content="no-referrer-when-downgrade" />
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
        {LOCALES.map((code) => (
          <link key={code} rel="alternate" hrefLang={LOCALE_META[code].htmlLang} href={loaderData.alternates[code]} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={loaderData.alternates.en} />
        {meta.fontHref && (
          <link rel="stylesheet" href={meta.fontHref} />
        )}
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
  const url = new URL(request.url);
  const locale = localeFromPathname(url.pathname);
  const alternates = alternatePaths(url.pathname);
  url.protocol = "https:";
  url.search = "";
  url.hash = "";
  const origin = `${url.protocol}//${url.host}`;
  return {
    isBot: isbot(request.headers.get("user-agent")),
    locale,
    origin,
    url: url.href,
    alternates: Object.fromEntries(
      LOCALES.map((code) => [code, `${origin}${alternates[code]}`]),
    ) as Record<Locale, string>,
  };
}

function errorCopy(locale: Locale) {
  return messages[locale].error;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const location = useLocation();
  const copy = errorCopy(localeFromPathname(location.pathname));
  if (isRouteErrorResponse(error)) {
    const isNotFound = error.status === 404;
    return (
      <main id="error-container">
        <h2>
          {isNotFound ? copy.pageNotFound : copy.error}
        </h2>
        <p>{
          isNotFound ?
            copy.notFoundBody :
            error.statusText || copy.unexpected
        }</p>
      </main>
    );
  } else if (error && error instanceof Error) {
    return (<>
      {error.stack && (
        <pre>
          <code>{error.stack}</code>
        </pre>
      )}
    </>);
  }
}
