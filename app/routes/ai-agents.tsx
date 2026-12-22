import type { Route } from "./+types/ai-agents";
import style from "css/hub.module.css";
import own from "css/platform.module.css";
import { Link, useRouteLoaderData } from "react-router";
import { FaGithub, FaNpm } from "react-icons/fa";
import { MetaTags, absoluteUrl } from "comps/metatags";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";
import { connectors } from "~/i18n/connectors";
import { agents } from "~/data/connectors.json";
import { en as copy } from "~/i18n/pages/en";
import { faqNode, type JsonLd } from "~/lib/schema";
import { LINKS } from "~/data/links";

const SKILLS_REPO = `${LINKS.github}/blazium-skills`;
const AGENTS_REPO = `${LINKS.github}/blazium-subagents`;
const SKILLS_NPM = "https://www.npmjs.com/package/@blazium-engine/skills";
const AGENTS_NPM = "https://www.npmjs.com/package/@blazium-engine/subagents";
const SKILLS_ID = `${SKILLS_REPO}#software`;
const AGENTS_ID = `${AGENTS_REPO}#software`;


export async function markdown() {
  const t = copy.aiAgents;
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# ${t.title}

${t.intro}

${t.worksWith}

[Editor connectors](https://blazium.app/connectors)

## ${t.skillsTitle}

${t.skillsBody}

- Source: ${SKILLS_REPO}
- npm: ${SKILLS_NPM}

### ${t.packsTitle}

${t.packsIntro}

${t.packs.map(x => `- **${x.name}**: ${x.body}`).join("\n")}

## ${t.agentsTitle}

${t.agentsBody}

- Source: ${AGENTS_REPO}
- npm: ${AGENTS_NPM}

### ${t.modesTitle}

${t.modes.map(x => `- **${x.name}**: ${x.body}`).join("\n")}

## ${t.toolsTitle}

${t.toolsIntro}

${t.tools.map(x => `- **${x.title}**: ${x.body}`).join("\n")}

## ${t.startTitle}

${t.start.map((x, i) => `${i + 1}. ${x}`).join("\n")}

## ${t.faqTitle}

${t.faq.map(f => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
}

export default ({ }: Route.ComponentProps) => {
  const { m, p, lp, locale } = useI18n();
  const t = p.aiAgents;
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  const url = `${origin}${lp("/ai-agents")}`;
  const software = (id: string, name: string, description: string, repo: string, npm: string, video: string, poster: string, caption: string): JsonLd => ({
    "@type": "SoftwareApplication",
    "@id": id,
    name,
    description,
    url: repo,
    downloadUrl: npm,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Windows, macOS, Linux",
    isAccessibleForFree: true,
    license: "https://opensource.org/licenses/MIT",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    codeRepository: repo,
    keywords: `Blazium, Godot, AI agents, ${agents.filter(a => a.editorCommand).map(a => a.name).join(", ")}`,
    video: {
      "@type": "VideoObject",
      name,
      description: caption,
      contentUrl: absoluteUrl(origin, video),
      thumbnailUrl: absoluteUrl(origin, poster),
      uploadDate: "2026-12-19",
    },
  });
  return <>
    <MetaTags
      title={t.title}
      description={t.description}
      image="/images/ai/social-ai-agents.jpg"
      imageAlt={t.title}
      imageWidth={1280}
      imageHeight={460}
      pageType="WebPage"
      about={SKILLS_ID}
      breadcrumbs={[{ name: t.nav, path: "/ai-agents" }]}
      jsonLd={[
        software(SKILLS_ID, "Blazium Skills", t.skillsBody, SKILLS_REPO, SKILLS_NPM, "/videos/ai/skills-tour.mp4", "/images/ai/poster-skills-tour.webp", t.skillsCaption),
        software(AGENTS_ID, "Blazium Subagents", t.agentsBody, AGENTS_REPO, AGENTS_NPM, "/videos/ai/subagents-tour.mp4", "/images/ai/poster-subagents-tour.webp", t.agentsCaption),
        faqNode(url, t.faq),
      ]}
    />
    <main className={style["main"]}>
      <header className={style["hero"]}>
        <div>
          <span className={style["kicker"]}>{t.kicker}</span>
          <h1>{t.heading}</h1>
          <p className={style["tagline"]}>{t.tagline}</p>
          <p>{t.intro}</p>
          <div className={own["actions"]}>
            <Link to="#skills" className="button">{t.getSkills}</Link>
            <Link to="#subagents" className="button secondary">{t.getAgents}</Link>
            <Link to={lp("/connectors")} className="button secondary">{connectors[locale].nav}</Link>
          </div>
          <small className={own["operator"]}>{t.worksWith}</small>
        </div>
        <img src={publicAsset("/images/ai/how-skills-work.webp")} alt={t.heroAlt} width={1280} height={720} fetchPriority="high" />
      </header>

      <section className={style["features"]} aria-labelledby="skills-title">
        <article id="skills">
          <div>
            <h2 id="skills-title">{t.skillsTitle}</h2>
            <p>{t.skillsBody}</p>
            <div className={own["actions"]}>
              <Link to={SKILLS_REPO} className="button"><FaGithub /> GitHub</Link>
              <Link to={SKILLS_NPM} className="button secondary"><FaNpm /> npm</Link>
            </div>
          </div>
          <figure className={own["figure"]}>
            <video
              src={publicAsset("/videos/ai/skills-tour.mp4")}
              poster={publicAsset("/images/ai/poster-skills-tour.webp")}
              controls muted playsInline preload="none" width={1280} height={720}
              aria-label={t.skillsTitle}
            />
            <figcaption>{t.skillsCaption}</figcaption>
          </figure>
        </article>
      </section>

      <section className={own["group"]} aria-labelledby="packs">
        <h2 id="packs">{t.packsTitle}</h2>
        <p>{t.packsIntro}</p>
        <ul className={own["cards"]}>
          {t.packs.map(x => <li key={x.name}><h3>{x.name}</h3><p>{x.body}</p></li>)}
        </ul>
      </section>

      <section className={style["features"]} aria-labelledby="subagents-title">
        <article id="subagents">
          <div>
            <h2 id="subagents-title">{t.agentsTitle}</h2>
            <p>{t.agentsBody}</p>
            <div className={own["actions"]}>
              <Link to={AGENTS_REPO} className="button"><FaGithub /> GitHub</Link>
              <Link to={AGENTS_NPM} className="button secondary"><FaNpm /> npm</Link>
            </div>
          </div>
          <figure className={own["figure"]}>
            <video
              src={publicAsset("/videos/ai/subagents-tour.mp4")}
              poster={publicAsset("/images/ai/poster-subagents-tour.webp")}
              controls muted playsInline preload="none" width={1280} height={720}
              aria-label={t.agentsTitle}
            />
            <figcaption>{t.agentsCaption}</figcaption>
          </figure>
        </article>
        <article>
          <div>
            <h2 id="modes">{t.modesTitle}</h2>
            <ul className={own["list"]}>
              {t.modes.map(x => <li key={x.name}><strong>{x.name}</strong>: {x.body}</li>)}
            </ul>
          </div>
          <img src={publicAsset("/images/ai/how-subagents-work.webp")} alt={t.agentsDiagramAlt} width={1280} height={720} loading="lazy" />
        </article>
      </section>

      <section className={own["group"]} aria-labelledby="tools">
        <h2 id="tools">{t.toolsTitle}</h2>
        <p>{t.toolsIntro}</p>
        <ul className={own["cards"]}>
          {t.tools.map(x => <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>)}
        </ul>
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
        <Link to={lp("/download/cli")} className="button secondary">blazium-cli</Link>
        <Link to={lp("/features")} className="button secondary">{m.nav.features}</Link>
        <Link to={lp("/download")} className="button">{m.nav.download}</Link>
      </nav>
    </main>
  </>
}
