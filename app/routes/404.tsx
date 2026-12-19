import type { Route } from "./+types/404";
import style from "css/404.module.css";
import { MetaTags } from "comps/metatags";
import { data, Link, redirect } from "react-router";
import { LINKS } from "~/data/links";
import { localeFromPathname, localizePath } from "~/i18n/locale";
import { useI18n } from "~/i18n/use-i18n";

const HTTPCodes = {
  "Found": 302,
  "See Other": 303,
  "Permanent Redirect": 308,
}

// Redirects for legacy paths, removed pages and discord invite link
const redirectMiddleware: Route.MiddlewareFunction = async ({ request, params }) => {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const to = (path: string) => localizePath(path, locale);

  switch (params["*"]) {
    // Discord server
    case "chat":
      return redirect(LINKS.discord, HTTPCodes["See Other"]);

    // permanet redirects
    case "blog":
      return redirect(to("/news"), HTTPCodes["Permanent Redirect"]);
    case "meet-the-team":
      return redirect(to("/developers"), HTTPCodes["Permanent Redirect"]);
    case "download/prebuilt-binaries":
    case "download/digital-store":
      return redirect(to("/download/editor"), HTTPCodes["Permanent Redirect"]);
    case "dev-tools/download":
      return redirect(to("/download/cli"), HTTPCodes["Permanent Redirect"]);

    case "what-is-blazium":
    case "games":
    case "games/hangman":
    case "privacy-policy":
    case "terms-of-service":
    case "licenses":
    case "roadmaps":
    case "road-maps":
    case "dev-tools":
      return redirect(to("/"), HTTPCodes["Found"]);

    // The old services page. Hosted services (crash reports, keys, multiplayer, store) are now Blazium Games.
    case "dev-tools/blazium-services":
      return redirect("https://blazium.games", HTTPCodes["Permanent Redirect"]);
  }
}

export const middleware: Route.MiddlewareFunction[] = [
  redirectMiddleware,
];

// Answer with a real 404 so search engines drop the URL instead of indexing this page.
export function loader({ }: Route.LoaderArgs) {
  return data(null, { status: 404 });
}

export default ({ }: Route.ComponentProps) => {
  const { m, p, lp } = useI18n();
  return <>
    <MetaTags
      title={m.notFound.metaTitle}
      description={p.seo.notFoundDescription}
      keywords=""
      noindex
    />
    <main className={style["main"]}>
      <h1>{m.notFound.heading}</h1>
      <nav>
        <ul>
          <li><Link to={lp("/")} className="button secondary">{m.notFound.home}</Link></li>
          <li><Link to={lp("/download")} className="button secondary">{m.nav.download}</Link></li>
          <li><Link to={lp("/features")} className="button secondary">{m.nav.features}</Link></li>
          <li><Link to={lp("/news")} className="button secondary">{m.nav.news}</Link></li>
          <li><Link to={LINKS.documentation} className="button secondary">{m.nav.documentation}</Link></li>
        </ul>
      </nav>
      <hr />
      <p>
        {m.notFound.issueLead}<Link to={LINKS.website_repo}>{m.notFound.issueLink}</Link>{m.notFound.issueTail}
      </p>
    </main>
  </>
}