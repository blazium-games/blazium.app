import type { ChangeEvent } from "react";
import type { Route } from "./+types/download-editor";
import style from "css/download-editor.module.css";
import { MetaTags, absoluteUrl } from "comps/metatags";
import { SITE_ORIGIN } from "~/lib/siteUrl";
import { ENGINE_ID, engineNode } from "~/lib/schema";
import { getArchs, getBuildsData, getOsList, getVersions, hasDotnetSupport } from "~/components/builds_data.server";
import { getIconOS, getPrettyArch, getPrettyOS, type BuildType, type VersionData } from "~/types";
import { Link, useFetcher, useRouteLoaderData } from "react-router";
import { digitalStores } from "~/data/stores";
import { Timestamp } from "comps/timestamp";
import { serverOnly$ } from "vite-env-only/macros";
import { useI18n } from "~/i18n/use-i18n";

export async function loader({ }: Route.LoaderArgs) {
  const data = await getBuildsData();
  const buildType = "release";
  const versions = getVersions(data, buildType);
  const version = versions[0] ?? "";
  const osList = getOsList(data, buildType, version);
  const os = osList[0] ?? "";
  const archs = getArchs(data, buildType, version, os);
  const arch = archs[0] ?? "";
  const supportsDotnet = hasDotnetSupport(data, buildType, version, os);

  const editor = (
    data[buildType]
      .find(v => v.version === version)
      ?.editors
      .find(editor => editor.os === os && (editor.arch ?? arch) === arch && (editor.dotnet ?? false) === false)
  ) ?? null;

  return {
    buildType,
    version,
    options: {
      versions,
      osList,
      archs,
      supportsDotnet,
    },
    ...editor,
  }
}

export const markdown = serverOnly$(async () => {
  const data = await getBuildsData();

  const makelisting = (data: VersionData[]) => 
`${data.map(entry => 
`### ${entry.version}

- [changelog](${entry.changelog_url})
- [checksum.txt](${SITE_ORIGIN}/api/checksums/${entry.deploy_type}/${entry.version}/checksum.txt)

#### Files

${entry.editors.map(entry => 
`- [${getPrettyOS(entry.os)}${entry.arch ? " " + getPrettyArch(entry.arch) : ""}${entry.dotnet ? " C#" : ""}](${entry.download_url})${entry.sha256 ? ` (SHA-256 \`${entry.sha256}\`)` : ""}`
).join("\n")}
`
).join("\n")}`;

  const content = 
`> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Download Blazium Engine

## Release Builds

${makelisting(data.release)}
## Nightly Builds

${makelisting(data.nightly)}
---

- [Blazium Hub](/download/hub)
- [Blazium CLI](/download/cli)
`;
  return content;
});

export async function action({ request }: Route.LoaderArgs) {
  const formData = await request.formData();
  const data = await getBuildsData();
  const buildType = formData.get("build_type") as BuildType ?? "release";
  const versions = getVersions(data, buildType);
  const version = versions.find(v => v === formData.get("version")) ?? versions[0] ?? "";
  const osList = getOsList(data, buildType, version);
  const os = osList.find(os => os === formData.get("os")) ?? osList[0] ?? "";
  const archs = getArchs(data, buildType, version, os);
  const arch = archs.find(arch => arch === formData.get("arch")) ?? archs[0] ?? "";
  const supportsDotnet = hasDotnetSupport(data, buildType, version, os);
  const dotnet = supportsDotnet ? (formData.get("dotnet") ?? "no") === "yes" : false;

  const editor = (
    data[buildType]
      .find(v => v.version === version)
      ?.editors
      .find(editor => editor.os === os && (editor.arch ?? arch) === arch && (editor.dotnet ?? false) === dotnet)
  ) ?? null;

  return {
    buildType,
    version,
    options: {
      versions,
      osList,
      archs,
      supportsDotnet,
    },
    ...editor,
  }
}

function SizeSpan({ bytes }: { bytes: number }) {
  const { intl } = useI18n();
  const FORMATS = ["Bytes", "KB", "MB", "GB"];

  let i = 0;
  while (1024 <= bytes && i < FORMATS.length - 1) {
    bytes /= 1024;
    ++i;
  }

  const digits = i === 0 ? 0 : 1;
  const amount = bytes.toLocaleString(intl, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return <span>{amount} {FORMATS[i]}</span>;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const fetcher = useFetcher<typeof action>()
  const data = fetcher.data ?? loaderData;
  const { m, p, lp, locale } = useI18n();
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  const selectBuild = (event: ChangeEvent<HTMLSelectElement>) => {
    if (event.currentTarget.form) fetcher.submit(event.currentTarget.form, { method: "POST" });
  };
  // Switching channels can replace the entire list of options. Keep each
  // selector in sync with the build used for the download and its checksums.
  const selection = (name: string, value: string) => ({
    name,
    value: fetcher.formData?.get(name)?.toString() ?? value,
    onChange: selectBuild,
  });
  const buildLabel = data.buildType === "nightly" ? m.download.nightly : m.download.release;

  return <>
    <MetaTags
      title={p.seo.editorTitle}
      description={p.seo.editorDescription}
      image="/images/editor.webp"
      imageAlt={m.home.editorAlt}
      imageWidth={1920}
      imageHeight={1009}
      pageType="ItemPage"
      about={ENGINE_ID}
      breadcrumbs={[{ name: m.nav.download, path: "/download" }, { name: m.download.standaloneEditor, path: "/download/editor" }]}
      jsonLd={[engineNode({
        description: p.seo.editorDescription,
        version: loaderData.buildType === "release" ? loaderData.version : undefined,
        screenshot: absoluteUrl(origin, "/images/editor.webp"),
      })]}
    />
    <main className={style["main"]}>
      <h1>{m.download.heading}</h1>
      <section className={style["download-section"]}>
        <fetcher.Form>
          <fieldset onChange={(e) => fetcher.submit(e.currentTarget.form, { method: "POST" })}>
            <label>
              <span>{m.download.release}</span>
              <input type="radio" name="build_type" value="release" defaultChecked />
            </label>
            <label>
              <span>{m.download.nightly}</span>
              <input type="radio" name="build_type" value="nightly" />
            </label>
          </fieldset>
          <fieldset>
            <label>
              <span>{m.download.version}</span>
              <select {...selection("version", data.version)}>
                {data.options.versions.map(version => (
                  <option key={version} value={version}>{version}</option>
                ))}
              </select>
            </label>
            <label>
              <span>{m.download.operatingSystem}</span>
              <select {...selection("os", data.os ?? "")}>
                {data.options.osList.map(os => (
                  <option key={os} value={os}>{getPrettyOS(os)}</option>
                ))}
              </select>
            </label>
            {data.options.archs.length > 0 && (
              <label>
                <span>{m.download.architecture}</span>
                <select {...selection("arch", data.arch ?? "")}>
                  {data.options.archs.map(arch => (
                    <option key={arch} value={arch}>{getPrettyArch(arch, locale)}</option>
                  ))}
                </select>
              </label>
            )}
            {data.options.supportsDotnet && (
              <label>
                <span>{m.download.csharp}</span>
                <select {...selection("dotnet", data.dotnet ? "yes" : "no")}>
                  <option value="no">{m.download.no}</option>
                  <option value="yes">{m.download.yes}</option>
                </select>
              </label>
            )}
          </fieldset>
        </fetcher.Form>
        <div>
          <Link to={data.download_url ?? ""} download className="button">
            {getIconOS(data.os ?? "windows")} {m.download.getBuild(buildLabel, data.version, Boolean(data.dotnet))}
          </Link>
          <small>
            {data.size && <SizeSpan bytes={data.size} />} &ndash; {data.timestamp && <Timestamp timestamp={data.timestamp} />}
          </small>
        </div>
        <Link to={lp(`/changelog?v=${data.buildType}_${data.version}`)} className="button secondary">{m.download.viewChangelog}</Link>
        <section className={style["verify-section"]}>
          <h2>{m.download.verifyTitle}</h2>
          <p>{m.download.verifyBody}</p>
          {data.sha256 && <p><small>SHA-256</small> <code>{data.sha256}</code></p>}
          <a href={`${import.meta.env.BASE_URL === "/" ? "" : SITE_ORIGIN}/api/checksums/${data.buildType}/${data.version}/checksum.txt`} className="button secondary">{m.download.allChecksums}</a>
        </section>
        <div>
          <div>
            <h2>{m.download.exportTemplates}</h2>
            <p>{m.download.exportBody}</p>
          </div>
          <ul>
            <li>
              <Link to={`https://cdn.blazium.app/${data.buildType}/${data.version}/Blazium_v${data.version}_export_templates.tpz`} download>
                {m.download.getFor(buildLabel, data.version)}
              </Link>
            </li>
            <li>
              <Link to={`https://cdn.blazium.app/${data.buildType}/${data.version}/Blazium_v${data.version}_mono_export_templates.tpz`} download>
                {m.download.getForDotnet(buildLabel, data.version)}
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <section className={style["stores-section"]}>
        <h2>{m.download.alsoOn}</h2>
        <ul>
          {digitalStores.map(store => (
            <li key={store.name}>
              <Link to={store.download_url} className="button secondary"><store.icon />{store.name}</Link>
            </li>
          ))}
        </ul>
      </section>
      <div className={style["idkhtni-div"]}>
        <section>
          <h2>{m.download.hubTitle}</h2>
          <p>{m.download.hubBody}</p>
          <Link to={lp("/download/hub")} className="button">{m.download.downloadHub}</Link>
        </section>
        <section>
          <h2>{m.download.cliTitle}</h2>
          <p>{m.download.cliBody}</p>
          <Link to={lp("/download/cli")} className="button">{m.download.downloadCli}</Link>
        </section>
      </div>
    </main>
  </>
}
