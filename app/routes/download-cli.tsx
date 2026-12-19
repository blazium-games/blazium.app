import type { Route } from "./+types/download-cli";
import style from "css/tools.module.css";
import { ToolDownloads, ToolPage, ToolVideo, sortDownloads } from "comps/tool_page";
import { MetaTags } from "comps/metatags";
import { en as copy } from "~/i18n/pages/en";
import { CLI_ID, toolNode } from "~/lib/schema";
import { getLatestToolData } from "~/components/tools_data.server";
import { LINKS } from "~/data/links";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";
import { useRouteLoaderData } from "react-router";

const NPM = "npm install -g @blazium-engine/cli";

export async function loader({ }: Route.LoaderArgs) {
  const latestData = await getLatestToolData("cli");
  return latestData;
}

export async function markdown() {
  const latest = await loader({} as Route.LoaderArgs);
  const content = 
`> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Download Blazium CLI

${copy.cli.description}

${copy.cli.points.map(p => `- ${p}`).join("\n")}

> Blazium CLI is still in early development, issues are expected.

## Download${latest?.version ? ` (version ${latest.version})` : ""}

${sortDownloads(latest?.downloads).map(s => 
`- [${s.platform} ${s.arch}](${s.download_url}) (SHA-256 \`${s.sha256}\`)`
).join("\n")}

> Last updated ${latest?.released_on}

---

- npm: \`${NPM}\`
- [Recorded session (MP4)](/videos/tools/cli-tour.mp4)
- [Source code](${LINKS.github}/blazium-cli)
- [Blazium Hub](/download/hub)
- [Standalone Editor](/download/editor)
- [Blazium Toolchain](/download/toolchain)
- [Blazium Crash Reporter](/download/crash-reporter)
`;
  return content;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, p, lp } = useI18n();
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  return <>
    <MetaTags
      title={p.cli.title}
      description={p.cli.description}
      image="/images/tools/social-cli.jpg"
      imageAlt={p.cli.title}
      imageWidth={1280}
      imageHeight={460}
      pageType="ItemPage"
      about={CLI_ID}
      breadcrumbs={[{ name: m.nav.download, path: "/download" }, { name: "Blazium CLI", path: "/download/cli" }]}
      jsonLd={[toolNode({
        id: CLI_ID,
        name: "Blazium CLI",
        description: p.cli.description,
        url: `${origin}${lp("/download/cli")}`,
        repo: `${LINKS.github}/blazium-cli`,
        version: loaderData?.version,
        released: loaderData?.released_on,
        operatingSystem: "Windows, Linux",
        features: p.cli.points,
        screenshots: [`${origin}${publicAsset("/images/tools/editor-snapshot.webp")}`],
        video: {
          name: p.cli.videoTitle,
          description: p.cli.videoCaption,
          contentUrl: `${origin}${publicAsset("/videos/tools/cli-tour.mp4")}`,
          thumbnailUrl: `${origin}${publicAsset("/images/tools/poster-cli-tour.webp")}`,
          uploadDate: "2026-12-19",
        },
      })]}
    />
    <ToolPage
      title={m.download.cliTitle}
      intro={p.cli.description}
      points={p.cli.points}
      repo={`${LINKS.github}/blazium-cli`}
      others={[
        { to: "/download/hub", label: m.download.hubTitle },
        { to: "/download/editor", label: m.download.standaloneEditor },
        { to: "/download/toolchain", label: p.toolchain.name },
        { to: "/download/crash-reporter", label: p.crashReporter.name },
      ]}
    >
      <ToolVideo src="/videos/tools/cli-tour.mp4" poster="/images/tools/poster-cli-tour.webp" title={p.cli.videoTitle} caption={p.cli.videoCaption} />
      <figure className={style["video"]}>
        <img src={publicAsset("/images/tools/editor-snapshot.webp")} alt={p.cli.snapshotAlt} width={1280} height={678} loading="lazy" />
        <figcaption>{p.cli.snapshotAlt}</figcaption>
      </figure>
      <ToolDownloads data={loaderData} npm={NPM} early={m.download.early(m.download.cliTitle)} />
    </ToolPage>
  </>
}
