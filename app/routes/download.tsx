import type { Route } from "./+types/download";
import style from "css/download-index.module.css";
import { MetaTags } from "comps/metatags";
import { Link } from "react-router";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";
import { en as copy } from "~/i18n/pages/en";

export async function markdown() {
  const d = copy.downloadIndex;
  const p = copy;
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# ${d.title}

${d.intro}

## [Blazium Hub](/download/hub) (${d.recommended.toLowerCase()})

${d.hubBody} ${d.hubPlatforms}.

## [${d.editorTitle}](/download/editor)

${d.editorBody} ${d.editorPlatforms}.

## [${d.cliTitle}](/download/cli)

${d.cliBody} ${d.cliPlatforms}.

## ${d.moreTitle}

- [${p.toolchain.name}](/download/toolchain): ${d.toolchainBody}
- [${p.crashReporter.name}](/download/crash-reporter): ${d.crashBody}
- [Blazium Games Launcher](/platform#launcher-app): ${p.platform.launcherCardBody}
- [${p.aiAgents.nav}](/ai-agents): ${p.aiAgents.cardBody}
`;
}

export default ({ }: Route.ComponentProps) => {
  const { m, p, lp } = useI18n();
  const d = p.downloadIndex;
  const options = [
    { name: "Blazium Hub", body: d.hubBody, platforms: d.hubPlatforms, to: "/download/hub", img: "/images/hub/projects.webp", primary: true },
    { name: d.editorTitle, body: d.editorBody, platforms: d.editorPlatforms, to: "/download/editor", img: "/images/editor.webp", primary: false },
    { name: d.cliTitle, body: d.cliBody, platforms: d.cliPlatforms, to: "/download/cli", img: "/images/tools/poster-cli-tour.webp", primary: false },
  ];
  const more = [
    { name: p.toolchain.name, body: d.toolchainBody, to: "/download/toolchain", img: "/images/tools/poster-toolchain-tour.webp" },
    { name: p.crashReporter.name, body: d.crashBody, to: "/download/crash-reporter", img: "/images/tools/crash-sent.webp" },
    { name: "Blazium Games Launcher", body: p.platform.launcherCardBody, to: "/platform#launcher-app", img: "/images/platform/launcher-game.webp" },
    { name: p.aiAgents.nav, body: p.aiAgents.cardBody, to: "/ai-agents", img: "/images/ai/how-subagents-work.webp" },
  ];
  return <>
    <MetaTags
      title={d.title}
      description={d.description}
      pageType="CollectionPage"
      breadcrumbs={[{ name: m.nav.download, path: "/download" }]}
    />
    <main className={style["main"]}>
      <h1>{d.title}</h1>
      <p>{d.intro}</p>
      <ul>
        {options.map((o) => (
          <li key={o.to} className={o.primary ? style["primary"] : undefined}>
            <Link to={lp(o.to)} tabIndex={-1} aria-hidden="true">
              <img src={publicAsset(o.img)} alt="" loading={o.primary ? "eager" : "lazy"} />
            </Link>
            <div>
              {o.primary && <span className={style["badge"]}>{d.recommended}</span>}
              <h2><Link to={lp(o.to)}>{o.name}</Link></h2>
              <p>{o.body}</p>
              <small>{o.platforms}</small>
            </div>
            <Link to={lp(o.to)} className={o.primary ? "button" : "button secondary"}>{d.choose(o.name)}</Link>
          </li>
        ))}
      </ul>
      <section className={style["more"]} aria-labelledby="more-tools">
        <h2 id="more-tools">{d.moreTitle}</h2>
        <p>{d.moreIntro}</p>
        <ul>
          {more.map((o) => (
            <li key={o.to}>
              <Link to={lp(o.to)} tabIndex={-1} aria-hidden="true">
                <img src={publicAsset(o.img)} alt="" loading="lazy" />
              </Link>
              <div>
                <h3><Link to={lp(o.to)}>{o.name}</Link></h3>
                <p>{o.body}</p>
              </div>
              <Link to={lp(o.to)} className="button secondary">{d.learnMore(o.name)}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  </>
}
