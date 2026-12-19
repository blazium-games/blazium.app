import type { Route } from "./+types/download-toolchain";
import style from "css/tools.module.css";
import { MetaTags } from "comps/metatags";
import { ToolDownloads, ToolPage, ToolVideo, sortDownloads } from "comps/tool_page";
import { getLatestToolData } from "~/components/tools_data.server";
import { useRouteLoaderData } from "react-router";
import { en as copy } from "~/i18n/pages/en";
import { TOOLCHAIN_ID, toolNode } from "~/lib/schema";
import { LINKS } from "~/data/links";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";

const REPO = `${LINKS.github}/blazium-toolchain`;
const NPM = "npm install -g @blazium-engine/toolchain";
const QUICK_START = [
  NPM,
  "blazium-toolchain list",
  "blazium-toolchain n64 setup --profile dev",
  "blazium-toolchain n64 build --out hello.z64",
  "blazium-toolchain n64 run hello.z64",
];

export async function loader({ }: Route.LoaderArgs) {
  return await getLatestToolData("toolchain");
}

export async function markdown() {
  const t = copy.toolchain;
  const latest = await loader({} as Route.LoaderArgs);
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# ${t.name}

${t.description}

${t.intro}

## ${t.consolesTitle}

${t.consoles.map(c => `- **${c.name}**: ${c.output}`).join("\n")}

${t.note}

## ${t.stepsTitle}

\`\`\`text
${QUICK_START.join("\n")}
\`\`\`

## Download${latest?.version ? ` (version ${latest.version})` : ""}

${sortDownloads(latest?.downloads).map(s => `- [${s.platform} ${s.arch}](${s.download_url}) (SHA-256 \`${s.sha256}\`)`).join("\n")}

- npm: \`${NPM}\`
- [Source code](${REPO})
- [Recorded session (MP4)](/videos/tools/toolchain-tour.mp4)
`;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, p, lp } = useI18n();
  const t = p.toolchain;
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  return <>
    <MetaTags
      title={t.title}
      description={t.description}
      image="/images/tools/social-tc.jpg"
      imageAlt={t.title}
      imageWidth={1280}
      imageHeight={460}
      pageType="ItemPage"
      about={TOOLCHAIN_ID}
      breadcrumbs={[{ name: m.nav.download, path: "/download" }, { name: t.name, path: "/download/toolchain" }]}
      jsonLd={[toolNode({
        id: TOOLCHAIN_ID,
        name: t.name,
        description: t.description,
        url: `${origin}${lp("/download/toolchain")}`,
        repo: REPO,
        version: loaderData?.version,
        released: loaderData?.released_on,
        operatingSystem: "Windows, Linux",
        license: "https://spdx.org/licenses/GPL-3.0-or-later.html",
        features: t.consoles.map(c => `${c.name}: ${c.output}`),
        screenshots: [`${origin}${publicAsset("/images/tools/n64-hello.webp")}`],
        video: {
          name: t.title,
          description: t.videoCaption,
          contentUrl: `${origin}${publicAsset("/videos/tools/toolchain-tour.mp4")}`,
          thumbnailUrl: `${origin}${publicAsset("/images/tools/poster-toolchain-tour.webp")}`,
          uploadDate: "2026-12-19",
        },
      })]}
    />
    <ToolPage
      title={t.name}
      intro={t.intro}
      repo={REPO}
      others={[
        { to: "/download/hub", label: "Blazium Hub" },
        { to: "/download/cli", label: "Blazium CLI" },
        { to: "/download/crash-reporter", label: p.crashReporter.name },
        { to: "/download/editor", label: m.download.standaloneEditor },
      ]}
    >
      <ToolVideo src="/videos/tools/toolchain-tour.mp4" poster="/images/tools/poster-toolchain-tour.webp" title={t.title} caption={t.videoCaption} />

      <section className={style["section"]} aria-labelledby="tc-consoles">
        <h2 id="tc-consoles">{t.consolesTitle}</h2>
        <table className={style["table"]}>
          <tbody>
            {t.consoles.map(c => <tr key={c.name}><th scope="row">{c.name}</th><td>{c.output}</td></tr>)}
          </tbody>
        </table>
        <p>{t.note}</p>
      </section>

      <section className={style["section"]} aria-labelledby="tc-shots">
        <h2 id="tc-shots">{t.shotsTitle}</h2>
        <div className={style["pair"]}>
          <figure className={style["video"]}>
            <img src={publicAsset("/images/tools/n64-hello.webp")} alt={t.helloAlt} width={768} height={600} loading="lazy" />
            <figcaption>{t.helloCaption}</figcaption>
          </figure>
          <figure className={style["video"]}>
            <video src={publicAsset("/videos/tools/n64-quad.mp4")} poster={publicAsset("/images/tools/poster-n64-quad.webp")} autoPlay loop muted playsInline aria-label={t.quadAlt} width={480} height={360} />
            <figcaption>{t.quadCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className={style["section"]} aria-labelledby="tc-start">
        <h2 id="tc-start">{t.stepsTitle}</h2>
        <pre className={style["code"]}><code>{QUICK_START.join("\n")}</code></pre>
      </section>

      <ToolDownloads data={loaderData} npm={NPM} early={m.download.early(t.name)} />
    </ToolPage>
  </>
}
