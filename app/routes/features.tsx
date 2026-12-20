import { Link } from "react-router";
import type { Route } from "./+types/features";
import style from "css/features.module.css";
import { MetaTags } from "comps/metatags";
import { ENGINE_ID } from "~/lib/schema";
import { featuresList } from "data/features";
import { publicAsset } from "~/lib/publicAsset";
import { localizeFeatures } from "~/i18n/features";
import { useI18n } from "~/i18n/use-i18n";

function posterFor(img: string | undefined): string | undefined {
  if (!img) return undefined;
  return img.startsWith("/") ? publicAsset(img) : img;
}

const VIDEO_CATALOG = "https://github.com/blazium-games/blazium-assets/tree/main/Marketing/Videos";

export async function markdown() {
  const content = 
`> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Features of the Blazium Engine

${Object.entries(featuresList).map(([title, features]) => 
`## ${title}

${features.map(feature =>
`### ${feature.title}
${feature.img && `\n![](${feature.img})\n`}${"videos" in feature ? `\n${feature.videos.map(v => `- [${v.kind === "test" ? `Watch the ${v.name ? `${v.name} ` : ""}test run${v.failing ? " (some checks failed)" : ""}` : "Watch the tour"}](${v.src})`).join("\n")}\n` : ""}
${feature.description}${"links" in feature ? `\n${feature.links.map(link => `- [${link.label}](${link.url})`).join("\n")}` : ""}
`
).join("\n")}
`
).join("")}
`;
  return content;
}

export default ({ }: Route.ComponentProps) => {
  const { m, p, lp, locale } = useI18n();
  const groups = localizeFeatures(locale);
  const videoCount = groups.reduce((n, g) => n + g.features.reduce((k, f) => k + (f.videos?.length ?? 0), 0), 0);
  return <>
    <MetaTags
      title={m.featuresPage.title}
      description={p.seo.featuresDescription}
      image="/images/editor.webp"
      imageAlt={m.home.editorAlt}
      imageWidth={1920}
      imageHeight={1009}
      about={ENGINE_ID}
      breadcrumbs={[{ name: m.nav.features, path: "/features" }]}
    />
    <main className={style["main"]}>
      <hgroup>
        <h1>{m.featuresPage.title}</h1>
        <div>
          <p>
            {m.featuresPage.description}
          </p>
          <p className={style["videos-note"]}>
            {m.featuresPage.videosNote.replace("{count}", String(videoCount))}
            {" "}
            <Link to={VIDEO_CATALOG}>{m.featuresPage.videosLink}</Link>
          </p>
        </div>
        <img src={publicAsset("/images/editor.webp")} alt={m.home.editorAlt} fetchPriority="high" />
      </hgroup>
      <section>
        <aside>
          <h2>{m.featuresPage.title}</h2>
          <ul>
            {groups.map((group) => (
              <li key={group.id}>
                <details name="features-nav">
                  <summary className="button secondary">{group.title}</summary>
                  <nav>
                    <ul>
                      {group.features.map(feature =>
                        <li key={feature.id}>
                          <Link to={`#${feature.id}`}>{feature.title}</Link>
                        </li>
                      )}
                    </ul>
                  </nav>
                </details>
              </li>
            ))}
          </ul>
        </aside>
        {groups.map((group) => (
          <section key={group.id} id={group.id}>
            <h2>{group.title}</h2>
            {group.features.map(feature => (
              <article key={feature.id} id={feature.id}>
                <h3>{feature.title}</h3>
                {feature.videos ?
                  feature.videos.map((video, index) =>
                    <figure key={video.src}>
                      <video
                        src={video.src.startsWith("/") ? publicAsset(video.src) : video.src}
                        poster={posterFor(video.poster ?? (index === 0 ? feature.img : undefined))}
                        controls
                        playsInline
                        preload="none"
                        aria-label={video.name ? `${feature.title}: ${video.name}` : feature.title}
                      />
                      <figcaption>
                        {video.name && <strong>{video.name}: </strong>}
                        {video.kind === "tour" ? m.featuresPage.tourCaption : video.failing ? m.featuresPage.testRunFailingCaption : m.featuresPage.testRunCaption}
                      </figcaption>
                    </figure>
                  )
                : feature.img &&
                  <img src={feature.img.startsWith("/") ? publicAsset(feature.img) : feature.img} alt={feature.title} loading="lazy" />
                }
                <p>{feature.description}</p>
                {feature.links &&
                  <nav>
                    <ul>
                      {feature.links.map(link =>
                        <li key={link.url}>
                          <Link to={link.url.startsWith("/") ? lp(link.url) : link.url} className="button secondary">{link.label}</Link>
                        </li>
                      )}
                    </ul>
                  </nav>
                }
              </article>
            ))}
          </section>
        ))}
      </section>
    </main>
  </>
}