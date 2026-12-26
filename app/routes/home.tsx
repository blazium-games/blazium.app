import type { Route } from "./+types/home";
import style from "css/home.module.css";
import { MetaTags, absoluteUrl } from "comps/metatags";
import { getBuildsData } from "~/components/builds_data.server";
import { LINKS } from "~/data/links";
import { en as copy } from "~/i18n/pages/en";
import { ENGINE_ID, engineNode, faqNode } from "~/lib/schema";
import { Link, redirect, useRouteLoaderData } from "react-router";
import { showcases } from "~/data/showcases";
import { ArticleCard } from "./news";
import { publicAsset } from "~/lib/publicAsset";
import { loadArticles } from "~/lib/articlesRss";
import { SiReadthedocs } from "react-icons/si";
import { IoLogoDiscord } from "react-icons/io5";
import { FaSquareGithub } from "react-icons/fa6";
import { isbot } from "isbot";
import { DEFAULT_LOCALE, preferredLocale } from "~/i18n/locale";
import { gameHealth } from "~/i18n/gameHealth";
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

  const [index, builds] = await Promise.all([loadArticles(), getBuildsData().catch(() => null)]);

  return {
    showcase,
    news: index?.items.slice(0, 4) ?? [],
    version: builds?.release[0]?.version,
  };
}

export async function markdown() {
  const h = copy.home;
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Blazium Engine

${h.heroTitle}

${h.heroBody}

- [Download](/download) · [Blazium Hub](/download/hub) · [Features](/features) · [News](/news) · [Documentation](${LINKS.documentation})

## ${h.whyTitle}

${h.why.map((w) => `- **${w.title}:** ${w.body}`).join("\n")}

## ${h.hubTitle}

${h.hubBody} [Get Blazium Hub](/download/hub).

## ${h.stepsTitle}

${h.steps.map((st, i) => `${i + 1}. **${st.title}:** ${st.body}`).join("\n")}

## ${h.faqTitle}

${h.faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, p, lp, locale } = useI18n();
  const h = p.home;
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  return <>
    <MetaTags
      title={p.seo.homeTitle}
      description={p.seo.homeDescription}
      about={ENGINE_ID}
      jsonLd={[
        engineNode({
          description: p.seo.homeDescription,
          version: loaderData.version,
          screenshot: absoluteUrl(origin, "/images/editor.webp"),
        }),
        faqNode(`${origin}${lp("/")}`, h.faq),
      ]}
    />
    <main className={style["main"]} id="main-content">
      <section className={style["above-the-fold"]}>
        <div>
          <h1>
            <span>{m.home.kicker}</span>
            <span>{h.heroTitle}</span>
          </h1>
          <p>
            {h.heroBody}
          </p>
          <nav>
            <Link to={lp("/download/hub")} className="button">{h.getHub}</Link>
            <Link to={lp("/download")} className="button secondary">{m.nav.download}</Link>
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
      <section className={style["why"]}>
        <span>{h.whyKicker}</span>
        <h2>{h.whyTitle}</h2>
        <ul>
          {h.why.map((w) => (
            <li key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={`${style["why"]} ${style["from-godot"]}`} aria-labelledby="from-godot">
        <span>{p.migrate.homeKicker}</span>
        <h2 id="from-godot">{p.migrate.homeTitle}</h2>
        <p>{p.migrate.homeBody}</p>
        <nav>
          <Link to={lp("/migrate")} className="button">{p.migrate.homeLink}</Link>
        </nav>
      </section>
      <section className={style["hub"]}>
        <div>
          <span>{h.hubKicker}</span>
          <h2>{h.hubTitle}</h2>
          <p>{h.hubBody}</p>
          <nav>
            <Link to={lp("/download/hub")} className="button">{h.getHub}</Link>
            <Link to={lp("/download/hub")} className="button secondary">{h.hubMore}</Link>
          </nav>
        </div>
        <video
          src={publicAsset("/videos/hub/projects.mp4")}
          poster={publicAsset("/images/hub/poster-projects.webp")}
          aria-label={h.hubVideoLabel}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          width={960}
          height={540}
        />
      </section>
      <section className={style["steps"]}>
        <h2>{h.stepsTitle}</h2>
        <ol>
          {h.steps.map((st) => (
            <li key={st.title}>
              <h3>{st.title}</h3>
              <p>{st.body}</p>
            </li>
          ))}
        </ol>
        <p>{h.preferEditor} <Link to={lp("/download/editor")}>{h.getEditor}</Link></p>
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
          {m.home.gamesLead}<Link to="https://blazium.games">blazium.games</Link>{m.home.gamesTail}{" "}
          <Link to={lp("/platform")}>{p.platform.homeLink}</Link>
        </p>
        <p>
          <Link to={lp("/ai-agents")}>{p.aiAgents.homeLink}</Link>
        </p>
        <p>
          <Link to={lp("/game-health")}>{gameHealth[locale].nav}</Link>
        </p>
        <ul>
          <li>
            <h3><FaSquareGithub /> {m.home.githubTitle}</h3>
            <p>{m.home.githubBody}</p>
            <Link to={LINKS.engine_repo} className="button">{m.home.viewOnGitHub}</Link>
          </li>
          <li>
            <h3><SiReadthedocs /> {m.home.docsTitle}</h3>
            <p>{m.home.docsBody}</p>
            <Link to={LINKS.documentation} className="button">{m.home.readTheDocs}</Link>
          </li>
          <li>
            <h3><IoLogoDiscord /> {m.home.discordTitle}</h3>
            <p>{m.home.discordBody}</p>
            <Link to={LINKS.discord} className="button">{m.home.joinDiscord}</Link>
          </li>
        </ul>
      </section>
      <section className={style["faq"]}>
        <h2>{h.faqTitle}</h2>
        {h.faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
    </main>
  </>
}
