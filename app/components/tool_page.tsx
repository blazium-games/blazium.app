import type { ReactNode } from "react";
import { Link } from "react-router";
import style from "css/tools.module.css";
import { Timestamp } from "comps/timestamp";
import { getIconOS, getPrettyArch, getPrettyOS, type ToolManifest } from "~/types";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";

type Download = ToolManifest["versions"][string]["downloads"][number];

export type ToolData = {
  version: string;
  released_on?: string | undefined;
  downloads?: Download[] | undefined;
} | null | undefined;

const OS_ORDER = ["windows", "linux", "darwin", "macos"];
const ARCH_ORDER = ["x86_64", "arm64", "x86_32"];

/** Windows before Linux, 64-bit before 32-bit, so the common choice comes first. */
export function sortDownloads(downloads: Download[] | undefined): Download[] {
  const rank = (list: string[], v: string) => {
    const i = list.indexOf(v);
    return i < 0 ? list.length : i;
  };
  return [...(downloads ?? [])].sort((a, b) =>
    rank(OS_ORDER, a.platform) - rank(OS_ORDER, b.platform) || rank(ARCH_ORDER, a.arch) - rank(ARCH_ORDER, b.arch));
}

export function ToolDownloads({ data, npm, early }: { data: ToolData; npm?: string | undefined; early?: string | undefined }) {
  const { m, p, locale } = useI18n();
  return (
    <section className={style["downloads"]} aria-labelledby="tool-downloads">
      <h2 id="tool-downloads">
        {p.tools.downloads}
        {data?.version && <span className={style["version"]}>{p.hub.version(data.version)}</span>}
      </h2>
      {early && <small>{early}</small>}
      <ul>
        {sortDownloads(data?.downloads).map((d) => (
          <li key={d.sha256}>
            <a download href={d.download_url} className="button" title={`SHA-256 ${d.sha256}`}>
              {getIconOS(d.platform)}
              {getPrettyOS(d.platform, locale)} {getPrettyArch(d.arch, locale)}
            </a>
          </li>
        ))}
      </ul>
      {npm && (
        <p className={style["npm"]}>
          {p.tools.npm} <code>{npm}</code>
        </p>
      )}
      {data?.released_on && <small>{m.download.lastUpdated} <Timestamp timestamp={data.released_on} /></small>}
    </section>
  );
}

export function ToolVideo({ src, poster, title, caption }: { src: string; poster: string; title: string; caption: string }) {
  return (
    <figure className={style["video"]}>
      <video
        src={publicAsset(src)}
        poster={publicAsset(poster)}
        controls
        muted
        playsInline
        preload="none"
        aria-label={title}
        width={1280}
        height={720}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ToolPage({ title, intro, points, repo, children, others }: {
  title: string;
  intro: string;
  points?: string[] | undefined;
  repo: string;
  children: ReactNode;
  others: { to: string; label: string }[];
}) {
  const { p, lp } = useI18n();
  return (
    <main className={style["main"]}>
      <header>
        <h1>{title}</h1>
        <p>{intro}</p>
        {points && points.length > 0 && (
          <ul className={style["points"]}>
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}
        <p className={style["links"]}>
          <a href="#tool-downloads" className="button">{p.tools.downloads}</a>
          <Link to={repo} className="button secondary">{p.tools.source}</Link>
        </p>
      </header>
      {children}
      <nav aria-label={p.tools.otherTools}>
        <h2>{p.tools.otherTools}</h2>
        <div>
          {others.map((o) => <Link key={o.to} to={lp(o.to)} className="button secondary">{o.label}</Link>)}
        </div>
      </nav>
    </main>
  );
}
