import type { Route } from "./+types/home";
import style from "css/home.module.css";
import { MetaTags } from "comps/metatags";
import { Link, redirect } from "react-router";
import { showcases } from "~/data/showcases";
import { ArticleCard } from "./news";
import { publicAsset } from "~/lib/publicAsset";
import { loadArticles } from "~/lib/articlesRss";
import { SiReadthedocs } from "react-icons/si";
import { IoLogoDiscord } from "react-icons/io5";
import { FaSquareGithub } from "react-icons/fa6";
import { isbot } from "isbot";
import { DEFAULT_LOCALE, preferredLocale } from "~/i18n/locale";
import { useI18n } from "~/i18n/use-i18n";

export const middleware: Route.MiddlewareFunction[] = [
  async ({ request }) => {
    const url = new URL(request.url);
    if (url.pathname !== "/") return;
    if (isbot(request.headers.get("user-agent"))) return;

    const locale = preferredLocale(request.headers.get("cookie"), request.headers.get("accept-language"));
    if (locale === DEFAULT_LOCALE) return;

    return redirect(`/${locale}${url.search}`, {
      status: 302,
      headers: {
        "Vary": "Accept-Language, Cookie",
        "Cache-Control": "private, no-store",
      },
    });
  },
];

export async function loader({ }: Route.LoaderArgs) {
  const showcase = showcases[Math.floor(Math.random() * showcases.length)];

  const index = await loadArticles();

  return {
    showcase,
    news: index?.items.slice(0, 4) ?? [],
  };
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, lp } = useI18n();
  return <>
    <MetaTags />
    <main className={style["main"]} id="main-content">
      <section className={style["above-the-fold"]}>
        <div>
          <h1>
            <span>{m.home.kicker}</span>
            <span>{m.home.heroTitle}</span>
          </h1>
          <p>
            {m.home.heroBody}
          </p>
          <nav>
            <Link to={lp("/download")} className="button">{m.nav.download}</Link>
            <Link to={lp("/features")} className="button secondary">{m.nav.features}</Link>
          </nav>
        </div>
        <div>
          <video
            src={loaderData.showcase?.video}
            autoPlay
            muted
            loop
            disablePictureInPicture
            playsInline
            id="video-showcase"
            width={640}
            height={360}
          />
          <div>
            <label htmlFor="video-showcase">
              <span>{loaderData.showcase?.name}</span>
              <span>{loaderData.showcase?.credits.join(" \u2022 ")}</span>
            </label>
            {loaderData.showcase?.link && <Link to={loaderData.showcase.link.url}>{loaderData.showcase.link.label}</Link>}
          </div>
        </div>
      </section>
      <section className={style["news"]}>
        <h2>{m.home.latestNews}</h2>
        <Link to={lp("/news")} className="button secondary">{m.home.viewAll}</Link>
        {loaderData.news.map(article => <ArticleCard key={article.slug} data={article} />)}
      </section>
      <section className={style["features"]}>
        <div>
          <span>{m.home.featuresKicker}</span>
          <h2>{m.home.featuresTitle}</h2>
          <p>
            {m.home.featuresBody}
          </p>
          <Link to={lp("/features")} className="button">{m.home.seeAllFeatures}</Link>
        </div>
        <img src={publicAsset("/images/editor.webp")} alt={m.home.editorAlt} loading="lazy" />
      </section>
      <section className={style["get-involved"]}>
        <h2>{m.home.getInvolved}</h2>
        <p>
          {m.home.getInvolvedLead}<br />
          {m.home.getInvolvedRest}
        </p>
        <p>
          {m.home.gamesLead}<Link to="https://blazium.games">blazium.games</Link>{m.home.gamesTail}
        </p>
        <ul>
          <li>
            <h3><FaSquareGithub /> {m.home.githubTitle}</h3>
            <p>{m.home.githubBody}</p>
            <Link to="https://github.com/blazium-games/blazium" className="button">{m.home.viewOnGitHub}</Link>
          </li>
          <li>
            <h3><SiReadthedocs /> {m.home.docsTitle}</h3>
            <p>{m.home.docsBody}</p>
            <Link to="https://docs.blazium.app" className="button">{m.home.readTheDocs}</Link>
          </li>
          <li>
            <h3><IoLogoDiscord /> {m.home.discordTitle}</h3>
            <p>{m.home.discordBody}</p>
            <Link to="https://blazium.app/chat" className="button">{m.home.joinDiscord}</Link>
          </li>
        </ul>
      </section>
    </main >
  </>
}
