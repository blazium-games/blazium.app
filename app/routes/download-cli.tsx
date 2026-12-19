import type { Route } from "./+types/download-cli";
import style from "css/download.module.css";
import { MetaTags } from "comps/metatags";
import { en as copy } from "~/i18n/pages/en";
import { CLI_ID, toolNode } from "~/lib/schema";
import { getLatestToolData } from "~/components/tools_data.server";
import { Link, useRouteLoaderData } from "react-router";
import { getIconOS, getPrettyArch, getPrettyOS } from "~/types";
import { Timestamp } from "comps/timestamp";
import { LINKS } from "~/data/links";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";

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

${latest?.downloads?.map(s => 
`- [${s.platform} ${s.arch}](${s.download_url}) (SHA-256 \`${s.sha256}\`)`
).join("\n")}

> Last updated ${latest?.released_on}

---

- [Source code](${LINKS.github}/blazium-cli)
- [Blazium Hub](/download/hub)
- [Standalone Editor](/download/editor)
`;
  return content;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, p, lp, locale } = useI18n();
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  return <>
    <MetaTags
      title={p.cli.title}
      description={p.cli.description}
      image="/images/cli.png"
      imageAlt={m.download.cliScreenshot}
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
      })]}
    />
    <main className={style["main"]}>
      <header>
        <h1>{m.download.cliTitle}</h1>
        <p>
          {m.download.cliIntro}
        </p>
        <ul className={style["points"]}>
          {p.cli.points.map(point => <li key={point}>{point}</li>)}
        </ul>
        <Link to={`${LINKS.github}/blazium-cli`} className="button secondary">{m.download.checkGitHub}</Link>
        <img src={publicAsset("/images/cli.png")} alt={m.download.cliScreenshot} />
      </header>
      <section>
        <h2>{m.download.downloadHeading}</h2>
        <small>{m.download.early(m.download.cliTitle)}</small>
        <ul>
          {loaderData?.downloads?.map(data => 
            <li key={data.sha256}>
              <Link download to={data.download_url} className="button">
                {getIconOS(data.platform)}
                {getPrettyOS(data.platform, locale)} {getPrettyArch(data.arch, locale)}
              </Link>
            </li>
          )}
        </ul>
        <small>{m.download.lastUpdated} <Timestamp timestamp={loaderData?.released_on || ""} /></small>
      </section>
      <nav>
        <Link to={lp("/download/hub")} className="button secondary">{m.download.hubTitle}</Link>
        <Link to={lp("/download/editor")} className="button secondary">{m.download.standaloneEditor}</Link>
      </nav>
    </main>
  </>
}