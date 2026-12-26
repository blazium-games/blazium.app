import type { Route } from "./+types/platform";
import style from "css/hub.module.css";
import own from "css/platform.module.css";
import { Link, useRouteLoaderData } from "react-router";
import { FaGithub } from "react-icons/fa";
import { IoBookOutline, IoPlayCircle } from "react-icons/io5";
import { MetaTags, absoluteUrl } from "comps/metatags";
import { publicAsset } from "~/lib/publicAsset";
import { gameHealth } from "~/i18n/gameHealth";
import { useI18n } from "~/i18n/use-i18n";
import { en as copy } from "~/i18n/pages/en";
import { faqNode, type JsonLd } from "~/lib/schema";
import { LINKS } from "~/data/links";

const STORE = "https://blazium.games";
const DOCS = "https://docs.blazium.games";
const APP = "https://blazium.games/app";
const LAUNCHER_REPO = `${LINKS.github}/games_launcher`;
const PLANS_DOCS = `${DOCS}/docs/plans`;
export const PLATFORM_ID = "https://blazium.games/#organization";
const LAUNCHER_ID = "https://blazium.games/app#software";

export async function markdown() {
  const t = copy.platform;
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# ${t.title}

${t.intro}

- Store: ${STORE}
- Documentation: ${DOCS}
- ${t.operator}

## ${t.playersTitle}

${t.playersIntro}

${t.players.map(x => `- **${x.title}**: ${x.body}`).join("\n")}

## ${t.launcherTitle}

${t.launcherBody}

- Download: ${APP}
- Source code: ${LAUNCHER_REPO}

## ${t.devTitle}

${t.devIntro}

${t.dev.map(x => `### ${x.title}\n\n${x.body}`).join("\n\n")}

## ${t.hubTitle}

${t.hubBody}

## ${t.plansTitle}

${t.plansIntro} ${t.plansFee}

| | Free | Grow | Scale |
|---|---|---|---|
${t.plans.map(r => `| ${r.feature} | ${r.free} | ${r.grow} | ${r.scale} |`).join("\n")}

${t.plansPromo} Details: ${PLANS_DOCS}

## ${t.startTitle}

${t.start.map((x, i) => `${i + 1}. ${x}`).join("\n")}

## ${t.faqTitle}

${t.faq.map(f => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
}

export default ({ }: Route.ComponentProps) => {
  const { m, p, lp, locale } = useI18n();
  const t = p.platform;
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  const url = `${origin}${lp("/platform")}`;
  const platformNode: JsonLd = {
    "@type": "Organization",
    "@id": PLATFORM_ID,
    name: "Blazium Games",
    url: STORE,
    description: t.description,
    logo: absoluteUrl(origin, "/images/Brand Kit/Logo/PNG/Blazium_Logo.png"),
    parentOrganization: { "@type": "Organization", name: "Divine Games, Inc." },
    sameAs: [DOCS, `${LINKS.github}`],
    makesOffer: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
      { "@type": "Offer", name: "Grow", price: "29", priceCurrency: "USD", description: "Per game per month" },
      { "@type": "Offer", name: "Scale", price: "99", priceCurrency: "USD", description: "Per game per month" },
    ],
  };
  const launcherNode: JsonLd = {
    "@type": "SoftwareApplication",
    "@id": LAUNCHER_ID,
    name: "Blazium Games Launcher",
    description: t.launcherBody,
    url: APP,
    downloadUrl: APP,
    applicationCategory: "GameApplication",
    operatingSystem: "Windows 10, Windows 11, Linux",
    isAccessibleForFree: true,
    license: "https://opensource.org/licenses/MIT",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    codeRepository: LAUNCHER_REPO,
    publisher: { "@id": PLATFORM_ID },
    screenshot: absoluteUrl(origin, "/images/platform/launcher-game.webp"),
    video: {
      "@type": "VideoObject",
      name: t.launcherTitle,
      description: t.launcherCaption,
      contentUrl: absoluteUrl(origin, "/videos/platform/launcher-tour.mp4"),
      thumbnailUrl: absoluteUrl(origin, "/images/platform/poster-launcher-tour.webp"),
      uploadDate: "2026-12-19",
    },
  };
  return <>
    <MetaTags
      title={t.title}
      description={t.description}
      image="/images/platform/social-platform.jpg"
      imageAlt={t.title}
      imageWidth={1280}
      imageHeight={460}
      pageType="WebPage"
      about={PLATFORM_ID}
      breadcrumbs={[{ name: t.nav, path: "/platform" }]}
      jsonLd={[platformNode, launcherNode, faqNode(url, t.faq)]}
    />
    <main className={style["main"]}>
      <header className={style["hero"]}>
        <div>
          <span className={style["kicker"]}>{t.kicker}</span>
          <h1>{t.heading}</h1>
          <p className={style["tagline"]}>{t.tagline}</p>
          <p>{t.intro}</p>
          <div className={own["actions"]}>
            <Link to={STORE} className="button">{t.openStore}</Link>
            <Link to={DOCS} className="button secondary"><IoBookOutline /> {t.readDocs}</Link>
            <Link to="#plans" className="button secondary">{t.seePlans}</Link>
          </div>
          <small className={own["operator"]}>{t.operator}</small>
        </div>
        <img src={publicAsset("/images/hub/dashboard-publish.webp")} alt={t.hubAlt} width={1366} height={768} fetchPriority="high" />
      </header>

      <section className={own["group"]} aria-labelledby="players">
        <h2 id="players">{t.playersTitle}</h2>
        <p>{t.playersIntro}</p>
        <ul className={own["cards"]}>
          {t.players.map(x => <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>)}
        </ul>
      </section>

      <section className={style["features"]} aria-labelledby="launcher">
        <article id="launcher-app">
          <div>
            <h2 id="launcher">{t.launcherTitle}</h2>
            <p>{t.launcherBody}</p>
            <div className={own["actions"]}>
              <Link to={APP} className="button"><IoPlayCircle /> {t.launcherDownload}</Link>
              <Link to={LAUNCHER_REPO} className="button secondary"><FaGithub /> {t.launcherSource}</Link>
            </div>
          </div>
          <figure className={own["figure"]}>
            <video
              src={publicAsset("/videos/platform/launcher-tour.mp4")}
              poster={publicAsset("/images/platform/poster-launcher-tour.webp")}
              controls muted playsInline preload="none" width={1280} height={800}
              aria-label={t.launcherTitle}
            />
            <figcaption>{t.launcherCaption}</figcaption>
          </figure>
        </article>
      </section>

      <section className={own["group"]} aria-labelledby="developers">
        <h2 id="developers">{t.devTitle}</h2>
        <p>{t.devIntro}</p>
        <ul className={own["cards"]}>
          {t.dev.map(x => <li key={x.id} id={x.id}><h3>{x.title}</h3><p>{x.body}</p>{x.id === "quality" && <p><Link to={lp("/game-health")}>{gameHealth[locale].nav}</Link></p>}</li>)}
        </ul>
      </section>

      <section className={style["features"]} aria-labelledby="hub">
        <article>
          <div>
            <h2 id="hub">{t.hubTitle}</h2>
            <p>{t.hubBody}</p>
            <div className={own["actions"]}>
              <Link to={lp("/download/hub")} className="button">{t.hubLink}</Link>
            </div>
          </div>
          <img src={publicAsset("/images/hub/projects.webp")} alt={p.hub.features[0]!.alt} width={1366} height={768} loading="lazy" />
        </article>
      </section>

      <section className={own["group"]} id="plans" aria-labelledby="plans-title">
        <h2 id="plans-title">{t.plansTitle}</h2>
        <p>{t.plansIntro} {t.plansFee}</p>
        <div className={own["tableWrap"]}>
          <table className={own["plans"]}>
            <thead>
              <tr>
                <td>{t.plansHead.feature}</td>
                <th scope="col">{t.plansHead.free}</th>
                <th scope="col">{t.plansHead.grow}</th>
                <th scope="col">{t.plansHead.scale}</th>
              </tr>
            </thead>
            <tbody>
              {t.plans.map(r => (
                <tr key={r.feature}>
                  <th scope="row">{r.feature}</th>
                  <td>{r.free}</td>
                  <td>{r.grow}</td>
                  <td>{r.scale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <small>{t.plansPromo} <Link to={PLANS_DOCS}>{t.plansLink}</Link></small>
      </section>

      <section className={style["columns"]}>
        <div>
          <h2>{t.startTitle}</h2>
          <ol>{t.start.map(s => <li key={s}>{s}</li>)}</ol>
        </div>
        <div>
          <h2>{t.faqTitle}</h2>
          <div className={style["faq"]}>
            {t.faq.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <nav className={style["other"]}>
        <span>{t.other}</span>
        <Link to={lp("/download/hub")} className="button secondary">Blazium Hub</Link>
        <Link to={lp("/download")} className="button secondary">{m.nav.download}</Link>
        <Link to={lp("/features")} className="button secondary">{m.nav.features}</Link>
        <Link to={STORE} className="button">{t.openStore}</Link>
      </nav>
    </main>
  </>
}
