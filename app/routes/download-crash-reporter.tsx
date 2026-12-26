import type { Route } from "./+types/download-crash-reporter";
import style from "css/tools.module.css";
import { MetaTags, absoluteUrl } from "comps/metatags";
import { ToolDownloads, ToolPage, ToolVideo, sortDownloads } from "comps/tool_page";
import { getLatestToolData } from "~/components/tools_data.server";
import { Link, useRouteLoaderData } from "react-router";
import { en as copy } from "~/i18n/pages/en";
import { CRASH_REPORTER_ID, toolNode } from "~/lib/schema";
import { LINKS } from "~/data/links";
import { publicAsset } from "~/lib/publicAsset";
import { gameHealth } from "~/i18n/gameHealth";
import { useI18n } from "~/i18n/use-i18n";

const REPO = `${LINKS.github}/blazium_crash_reporter`;

export async function loader({ }: Route.LoaderArgs) {
  return await getLatestToolData("crash_reporter");
}

export async function markdown() {
  const c = copy.crashReporter;
  const latest = await loader({} as Route.LoaderArgs);
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# ${c.name}

${c.description}

${c.points.map(x => `- ${x}`).join("\n")}

## ${c.setupTitle}

${c.setup.map((x, i) => `${i + 1}. ${x}`).join("\n")}

${c.serverNote}

## ${c.coverageTitle}

${c.coverage.map(x => `- **${x.name}:** ${x.where}`).join("\n")}

[${gameHealth.en.nav}](/game-health) · [Blazium Games crash reporting guide](${LINKS.crashGuide}) · [${copy.dataConsent.title}](/data)

## Download${latest?.version ? ` (version ${latest.version})` : ""}

${sortDownloads(latest?.downloads).map(s => `- [${s.platform} ${s.arch}](${s.download_url}) (SHA-256 \`${s.sha256}\`)`).join("\n")}

- [Source code](${REPO})
- [Recording (MP4)](/videos/tools/crash-reporter.mp4)
`;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, p, lp, locale } = useI18n();
  const c = p.crashReporter;
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  return <>
    <MetaTags
      title={c.title}
      description={c.description}
      image="/images/tools/social-cr.jpg"
      imageAlt={c.title}
      imageWidth={1280}
      imageHeight={460}
      pageType="ItemPage"
      about={CRASH_REPORTER_ID}
      breadcrumbs={[{ name: m.nav.download, path: "/download" }, { name: c.name, path: "/download/crash-reporter" }]}
      jsonLd={[toolNode({
        id: CRASH_REPORTER_ID,
        name: c.name,
        description: c.description,
        url: `${origin}${lp("/download/crash-reporter")}`,
        repo: REPO,
        version: loaderData?.version,
        released: loaderData?.released_on,
        operatingSystem: "Windows, Linux",
        license: null,
        features: c.points,
        screenshots: [absoluteUrl(origin, "/images/tools/crash-sent.webp")],
        video: {
          name: c.title,
          description: c.videoCaption,
          contentUrl: absoluteUrl(origin, "/videos/tools/crash-reporter.mp4"),
          thumbnailUrl: absoluteUrl(origin, "/images/tools/poster-crash-reporter.webp"),
          uploadDate: "2026-12-19",
        },
      })]}
    />
    <ToolPage
      title={c.name}
      intro={c.description}
      points={c.points}
      repo={REPO}
      others={[
        { to: "/download/hub", label: "Blazium Hub" },
        { to: "/download/cli", label: "Blazium CLI" },
        { to: "/download/toolchain", label: p.toolchain.name },
        { to: "/download/editor", label: m.download.standaloneEditor },
      ]}
    >
      <div className={style["pair"]}>
        <ToolVideo src="/videos/tools/crash-reporter.mp4" poster="/images/tools/poster-crash-reporter.webp" title={c.title} caption={c.videoCaption} />
        <figure className={style["video"]}>
          <img src={publicAsset("/images/tools/crash-sent.webp")} alt={c.sentAlt} width={900} height={640} loading="lazy" />
          <figcaption>{c.sentAlt}</figcaption>
        </figure>
      </div>

      <section className={style["section"]} aria-labelledby="cr-setup">
        <h2 id="cr-setup">{c.setupTitle}</h2>
        <ol className={style["steps"]}>
          {c.setup.map(s => <li key={s}>{s}</li>)}
        </ol>
        <p>{c.serverNote}</p>
      </section>

      <section className={style["section"]} aria-labelledby="cr-coverage">
        <h2 id="cr-coverage">{c.coverageTitle}</h2>
        <table className={style["table"]}>
          <tbody>
            {c.coverage.map(x => <tr key={x.name}><th scope="row">{x.name}</th><td>{x.where}</td></tr>)}
          </tbody>
        </table>
        <p className={style["resources"]}>
          <Link to={lp("/game-health")}>{gameHealth[locale].nav}</Link>
          <a href={LINKS.crashGuide}>Blazium Games · {m.nav.documentation}</a>
          <Link to={lp("/data")}>{p.dataConsent.title}</Link>
        </p>
      </section>

      <ToolDownloads data={loaderData} />
    </ToolPage>
  </>
}
