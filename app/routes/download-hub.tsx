import type { Route } from "./+types/download-hub";
import style from "css/hub.module.css";
import { MetaTags, absoluteUrl } from "comps/metatags";
import { getLatestToolData } from "comps/tools_data.server";
import { Link, useRouteLoaderData } from "react-router";
import { getIconOS, getPrettyArch, getPrettyOS, type ToolManifest } from "~/types";
import { Timestamp } from "comps/timestamp";
import { LINKS } from "~/data/links";
import { hubAppImage } from "~/lib/hubAppImage";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";
import { en as copy } from "~/i18n/pages/en";
import { faqNode, HUB_ID, toolNode } from "~/lib/schema";
import { FaGithub } from "react-icons/fa6";
import { IoPlayCircle } from "react-icons/io5";

export async function loader({ }: Route.LoaderArgs) {
  const latest = await getLatestToolData("hub");
  if (!latest?.downloads) return null;
  return { ...latest, portable: await hubAppImage(latest.version) };
}

type Download = ToolManifest["versions"][string]["downloads"][number];

function downloadLabel(d: Download, locale?: Parameters<typeof getPrettyArch>[1]) {
  if (d.platform === "linux" && d.filename.endsWith(".deb")) return `Linux ${d.arch} (.deb)`;
  return `${getPrettyOS(d.platform)} ${getPrettyArch(d.arch, locale)}`;
}

/** 64-bit first: it's what most people need. */
function sortDownloads(list: Download[] = []): Download[] {
  const rank = (d: Download) => (d.platform === "windows" ? 0 : 2) + (d.arch === "x86_64" ? 0 : 1);
  return [...list].sort((a, b) => rank(a) - rank(b));
}

const MEDIA: Record<string, { video?: string, image: string }> = {
  projects: { video: "/videos/hub/projects.mp4", image: "/images/hub/poster-projects.webp" },
  templates: { video: "/videos/hub/templates.mp4", image: "/images/hub/poster-templates.webp" },
  editors: { image: "/images/hub/editors.webp" },
  news: { video: "/videos/hub/news.mp4", image: "/images/hub/poster-news.webp" },
  addons: { image: "/images/hub/addons.webp" },
  dashboard: { image: "/images/hub/dashboard-publish.webp" },
};

const SCREENSHOTS = ["projects", "templates-detail", "editors", "dashboard-publish"]
  .map((n) => `/images/hub/${n}.webp`);

export async function markdown() {
  const latest = await loader({} as Route.LoaderArgs);
  const h = copy.hub;
  const image = latest?.portable;
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Blazium Hub

${h.tagline} ${h.description}

![Blazium Hub](/images/hub/projects.webp)

## Download${latest?.version ? ` (version ${latest.version})` : ""}

${sortDownloads(latest?.downloads).map((s) => `- [${downloadLabel(s)}](${s.download_url}) (SHA-256 \`${s.sha256}\`)`).join("\n")}

${image ? `[Linux x86_64 (AppImage)](${image.download_url}) · [${h.signature}](${image.sig_url}) (SHA-256 \`${image.sha256}\`)

${h.portable}

\`\`\`sh
chmod +x ${image.filename}
./${image.filename}
\`\`\`` : ""}

${latest?.released_on ? `Released ${latest.released_on}.` : ""} ${h.early}

## ${h.featuresTitle}

${h.features.map((f) => `### ${f.title}\n\n${f.body}`).join("\n\n")}

## ${h.extrasTitle}

${h.extras.map((e) => `- ${e}`).join("\n")}

## ${h.stepsTitle}

${h.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

## ${h.reqTitle}

${h.req.map((r) => `- **${r.label}:** ${r.value}`).join("\n")}

## ${h.faqTitle}

${h.faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

---

- [Source code](${LINKS.github}/blazium-hub)
- [Hub tour video](/videos/hub/hub-tour.mp4)
- [Blazium CLI](/download/cli)
- [Standalone editor](/download/editor)
`;
}

function Media({ id, alt }: { id: string, alt: string }) {
  const media = MEDIA[id];
  if (!media) return null;
  if (!media.video) {
    return <img src={publicAsset(media.image)} alt={alt} loading="lazy" width={1366} height={768} />;
  }
  return (
    <video
      src={publicAsset(media.video)}
      poster={publicAsset(media.image)}
      aria-label={alt}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      width={960}
      height={540}
    />
  );
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, p, lp, locale } = useI18n();
  const h = p.hub;
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  const downloads = sortDownloads(loaderData?.downloads);
  const image = loaderData?.portable;

  return <>
    <MetaTags
      title={h.title}
      description={h.description}
      image="/images/social-hub.png"
      imageAlt={p.hub.tagline}
      imageWidth={1280}
      imageHeight={640}
      pageType="ItemPage"
      about={HUB_ID}
      breadcrumbs={[{ name: m.nav.download, path: "/download" }, { name: "Blazium Hub", path: "/download/hub" }]}
      jsonLd={[
        toolNode({
          id: HUB_ID,
          name: "Blazium Hub",
          description: h.description,
          url: `${origin}${lp("/download/hub")}`,
          repo: `${LINKS.github}/blazium-hub`,
          version: loaderData?.version,
          released: loaderData?.released_on,
          operatingSystem: "Windows, Linux",
          screenshots: SCREENSHOTS.map((s) => absoluteUrl(origin, s)),
          features: h.features.map((f) => f.title),
          video: {
            name: h.tourTitle,
            description: h.tourDescription,
            contentUrl: absoluteUrl(origin, "/videos/hub/hub-tour.mp4"),
            thumbnailUrl: absoluteUrl(origin, "/images/hub/projects.webp"),
            ...(loaderData?.released_on ? { uploadDate: loaderData.released_on } : {}),
          },
        }),
        faqNode(`${origin}${lp("/download/hub")}`, h.faq),
      ]}
    />
    <main className={style["main"]}>
      <header className={style["hero"]}>
        <div>
          <span className={style["kicker"]}>{h.kicker}</span>
          <h1>Blazium Hub</h1>
          <p className={style["tagline"]}>{h.tagline}</p>
          <p>{h.intro}</p>
          <div className={style["downloads"]} id="download">
            <h2>{h.downloadFor}{loaderData?.version && <small> · {h.version(loaderData.version)}</small>}</h2>
            <ul>
              {downloads.map((d, i) => (
                <li key={d.sha256}>
                  <Link download to={d.download_url} className={i === 0 ? "button" : "button secondary"} title={`${h.checksum} ${d.sha256}`}>
                    {getIconOS(d.platform)}
                    {downloadLabel(d, locale)}
                  </Link>
                </li>
              ))}
            </ul>
            {image && (
              <section className={style["portable"]}>
                <a href={image.download_url} className="button secondary" download>
                  {getIconOS(image.platform)} Linux x86_64 (AppImage)
                </a>
                <a href={image.sig_url} download>{h.signature}</a>
                <p>{h.portable}</p>
                <code>chmod +x {image.filename}<br />./{image.filename}</code>
                <small>SHA-256 <code>{image.sha256}</code></small>
              </section>
            )}
            {loaderData?.released_on && <small>{h.released} <Timestamp timestamp={loaderData.released_on} /></small>}
          </div>
          <nav className={style["links"]}>
            <Link to={publicAsset("/videos/hub/hub-tour.mp4")} reloadDocument><IoPlayCircle /> {h.watchTour}</Link>
            <Link to={`${LINKS.github}/blazium-hub`}><FaGithub /> {h.sourceCode}</Link>
          </nav>
        </div>
        <img src={publicAsset("/images/hub/projects.webp")} alt={h.features[0]!.alt} width={1366} height={768} fetchPriority="high" />
      </header>
      <p className={style["note"]}>{h.early}</p>

      <section className={style["features"]}>
        <h2>{h.featuresTitle}</h2>
        {h.features.map((f) => (
          <article key={f.id} id={f.id}>
            <div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
            <Media id={f.id} alt={f.alt} />
          </article>
        ))}
        <small>{h.demoNote}</small>
      </section>

      <section className={style["gallery"]}>
        <h2>{h.galleryTitle}</h2>
        <ul>
          {h.gallery.map((g) => (
            <li key={g.file}>
              <a href={publicAsset(`/images/hub/${g.file}.webp`)} target="_blank" rel="noopener">
                <img src={publicAsset(`/images/hub/${g.file}.webp`)} alt={g.caption} loading="lazy" width={1366} height={768} />
              </a>
              <span>{g.caption}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={style["columns"]}>
        <div>
          <h2>{h.extrasTitle}</h2>
          <ul>{h.extras.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
        <div>
          <h2>{h.stepsTitle}</h2>
          <ol>{h.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>
      </section>

      <section className={style["requirements"]}>
        <h2>{h.reqTitle}</h2>
        <dl>
          {h.req.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
        </dl>
      </section>

      <section className={style["faq"]}>
        <h2>{h.faqTitle}</h2>
        {h.faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <nav className={style["other"]}>
        <span>{h.otherTools}</span>
        <Link to={lp("/download/editor")} className="button secondary">{m.download.standaloneEditor}</Link>
        <Link to={lp("/download/cli")} className="button secondary">{m.download.cliTitle}</Link>
        <Link to="#download" className="button">{p.home.getHub}</Link>
      </nav>
    </main>
  </>
}
