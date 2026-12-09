import type { Route } from "./+types/download-cli";
import style from "css/download.module.css";
import { MetaTags } from "comps/metatags";
import { getLatestToolData } from "~/components/tools_data.server";
import { Link } from "react-router";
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

Blazium CLI is a free, open-source cli tool that helps you manage your projects and engine versions.

> Blazium CLI is still in early development, issues are expected.

${latest?.downloads?.map(s => 
`- [${s.platform} ${s.arch}](${s.download_url})`
).join("\n")}

> Last updated ${latest?.released_on}

---

- [Blazium Hub](/download/hub)
- [Standalone Editor](/download/editor)
`;
  return content;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, lp, locale } = useI18n();
  return <>
    <MetaTags
      title={m.download.cliPageTitle}
    />
    <main className={style["main"]}>
      <header>
        <h1>{m.download.cliTitle}</h1>
        <p>
          {m.download.cliIntro}
        </p>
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