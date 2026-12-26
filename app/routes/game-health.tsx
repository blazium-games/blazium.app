import type { Route } from "./+types/game-health";
import style from "css/hub.module.css";
import own from "css/platform.module.css";
import { Link, useRouteLoaderData } from "react-router";
import { MetaTags, absoluteUrl } from "comps/metatags";
import { LINKS } from "~/data/links";
import { gameHealth } from "~/i18n/gameHealth";
import { en } from "~/i18n/pages/en";
import { useI18n } from "~/i18n/use-i18n";
import { publicAsset } from "~/lib/publicAsset";
import { ENGINE_ID } from "~/lib/schema";

/** Screens of blazium.games with its sample data (npm run dev:mock in games_nginx). */
const SHOTS = ["crashes", "performance", "bugs"].map(name => `/images/health/${name}.webp`);
const EXAMPLE = "https://cubekid.blazium.games/tic-tac-toe";

export async function markdown() {
  const t = gameHealth.en;
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# ${t.nav}

${t.description}

${t.intro}

${t.cards.map(x => `- **${x.title}:** ${x.body}`).join("\n")}

## ${t.startTitle}

${t.start.map((x, i) => `${i + 1}. ${x}`).join("\n")}

${t.other}

## ${t.privacyTitle}

${t.privacy}

## ${t.historyTitle}

${t.history}

- [${t.guide}](${LINKS.healthGuide})
- [Crash reporting](${LINKS.crashGuide})
- [Performance metrics](${LINKS.metricsGuide})
- [${t.tryIt}](${EXAMPLE})
- [${en.crashReporter.name}](/download/crash-reporter)
- [${en.dataConsent.title}](/data)
`;
}

export default function GameHealth({ }: Route.ComponentProps) {
  const { p, lp, locale } = useI18n();
  const t = gameHealth[locale];
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  return <>
    <MetaTags
      title={t.nav}
      description={t.description}
      image={SHOTS[1]!}
      imageAlt={t.shots[1]!}
      imageWidth={1178}
      imageHeight={663}
      pageType="WebPage"
      about={ENGINE_ID}
      breadcrumbs={[{ name: t.nav, path: "/game-health" }]}
      jsonLd={SHOTS.map((src, i) => ({ "@type": "ImageObject", contentUrl: absoluteUrl(origin, src), caption: t.shots[i]! }))}
    />
    <main className={style["main"]}>
      <header className={style["hero"]}>
        <div>
          <h1>{t.nav}</h1>
          <p className={style["tagline"]}>{t.intro}</p>
          <p>{t.description}</p>
          <div className={own["actions"]}>
            <Link to="#start" className="button">{t.startTitle}</Link>
            <a href={LINKS.healthGuide} className="button secondary">{t.guide}</a>
          </div>
        </div>
        <Shot index={1} eager />
      </header>

      <section className={own["group"]} aria-label={t.nav}>
        <ul className={own["cards"]}>
          {t.cards.map(x => <li key={x.title}><h2>{x.title}</h2><p>{x.body}</p></li>)}
        </ul>
      </section>

      <section className={style["columns"]} aria-label={t.shotNote}>
        <Shot index={0} />
        <Shot index={2} />
      </section>

      <section className={style["columns"]}>
        <div id="start">
          <h2>{t.startTitle}</h2>
          <ol>
            {t.start.map(x => <li key={x}>{x}</li>)}
          </ol>
          <p>{t.other}</p>
        </div>
        <div>
          <h2>{t.privacyTitle}</h2>
          <p>{t.privacy}</p>
          <h2>{t.historyTitle}</h2>
          <p>{t.history} <Link to={lp("/platform#plans")}>{p.platform.plansTitle}</Link></p>
        </div>
      </section>

      <nav className={style["links"]} aria-label={t.guide}>
        <a href={LINKS.healthGuide}>{t.guide}</a>
        <a href={EXAMPLE}>{t.tryIt}</a>
        <Link to={lp("/download/crash-reporter")}>{p.crashReporter.name}</Link>
        <Link to={lp("/data")}>{p.dataConsent.title}</Link>
      </nav>
    </main>
  </>;
}

function Shot({ index, eager }: { index: number; eager?: boolean }) {
  const t = gameHealth[useI18n().locale];
  return (
    <figure className={own["figure"]}>
      <img src={publicAsset(SHOTS[index]!)} alt={t.shots[index]} width={1178} height={663} {...(eager ? { fetchPriority: "high" } : { loading: "lazy" })} />
      <figcaption>{t.shots[index]}. {t.shotNote}</figcaption>
    </figure>
  );
}
