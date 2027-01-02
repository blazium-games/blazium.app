import type { Route } from "./+types/article";
import style from "css/article.module.css";
import { MetaTags } from "comps/metatags";
import { loadArticles } from "~/lib/articlesRss";
import { articleNode } from "~/lib/schema";
import { useRouteLoaderData } from "react-router";
import { useI18n } from "~/i18n/use-i18n";
import { marked } from "marked";
import type { ArticleMetadata } from "~/types";
import { LINKS } from "~/data/links";
import { Timestamp } from "comps/timestamp";
import { JAM_BASE, JAM_SLUG, parseJam } from "~/lib/jam";
import { JamTracker } from "comps/JamTracker";
import jamStyles from "comps/JamTracker.module.css";
import { BeaconRun } from "comps/beacon-run";
import { redirect } from "react-router";
import { localeFromPathname, localizeHtmlHrefs } from "~/i18n/locale";

export async function loader({ params, request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  let slug = params.slug;
  const is_md_slug = slug.endsWith(".md");

  if (is_md_slug) slug = slug.slice(0, slug.length - 3);

  // Games content is a separate trust boundary. Render the versioned snapshot
  // as text and keep the Markdown download and tracker on their known paths.
  if (slug === JAM_SLUG) {
    const [meta, reader] = await Promise.all(["meta.json", "reader.json"].map(file =>
      fetch(JAM_BASE + "/" + file, { signal: AbortSignal.timeout(6000) })
        .then(r => r.ok ? r.json() : null).catch(() => null)));
    if (meta?.slug !== slug || ![meta.title, meta.description, meta.author, meta.date].every(s => typeof s === "string")
      || !Number.isFinite(Date.parse(meta.date))) throw new Response(undefined, { status: 404 });
    if (is_md_slug) return redirect(JAM_BASE + "/content.md", { status: 302 });
    const metadata: ArticleMetadata = {
      slug, title: meta.title, description: meta.description, author: meta.author, date: meta.date,
      changes: "", hosts: [], cover: JAM_BASE + "/assets/cover.png", link: JAM_BASE + "/meta.json",
      content_md: JAM_BASE + "/content.md", content_bbcode: JAM_BASE + "/content.bbcode",
    };
    return { metadata, sections: [], jam: parseJam(reader) };
  }

  const metadataRes = await fetch(`https://cdn.blazium.app/articles/${slug}/meta.json`);

  if (!metadataRes.ok) {
    throw new Response(undefined, { status: 404 });
  }

  const metadata: ArticleMetadata = await metadataRes.json();

  if (is_md_slug) return redirect(metadata.content_md, { status: 302 });

  const [contentRes, index] = await Promise.all([fetch(metadata.content_md), loadArticles()]);

  if (!contentRes.ok) throw new Response(undefined, { status: 404 });

  // Articles mirrored from IndieDB link to each other there. Point those links at our copy,
  // but only when we actually have that article; otherwise keep the IndieDB link working.
  const known = new Set(index?.items.map((item) => item.slug) ?? []);
  const indieDb = LINKS.indiedb.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const html = (await marked.parse(await contentRes.text()))
    .replace(new RegExp(`${indieDb}/(?:news|features)/([a-z0-9-]+)`, "g"), (url, slug: string) => known.has(slug) ? `/news/${slug}` : url)
    .replaceAll("https://blazium.app", "")
    // The page title is the only <h1>; headings inside the article start one level down.
    .replace(/<(\/?)h1\b/g, "<$1h2");
  // The articles feed supplies ordinary links for Hub, Markdown and BBCode.
  // Upgrade just the review's game paragraph to a trusted local player.
  const sections = slug === "2026-year-in-review"
    ? html.split(/<p><a href="\/beacon-run\/play\.html\?auto">[^\n]*?<\/p>/, 2)
    : [html];
  return { metadata, jam: null, sections: sections.map(section => localizeHtmlHrefs(section, locale)) };
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { metadata, jam } = loaderData;
  const { m, locale } = useI18n();
  const root = useRouteLoaderData("root") as { url?: string } | undefined;
  const url = root?.url ?? `https://blazium.app/news/${metadata.slug}`;
  const published = !Number.isNaN(new Date(metadata.date).getTime()) ? new Date(metadata.date).toISOString() : undefined;
  return <>
    <MetaTags
      title={metadata.title}
      description={metadata.description}
      author={metadata.author}
      image={metadata.cover}
      imageAlt={metadata.title}
      type="article"
      {...(published ? { publishedTime: published } : {})}
      pageType="ItemPage"
      breadcrumbs={[{ name: m.news.title, path: "/news" }, { name: metadata.title, path: `/news/${metadata.slug}` }]}
      jsonLd={[articleNode({
        url,
        title: metadata.title,
        description: metadata.description,
        image: metadata.cover,
        author: metadata.author,
        date: metadata.date,
        lang: locale,
      })]}
    />
    <main className={style["main"]}>
      <header>
        <img src={metadata.cover} alt={metadata.title} />
        <hgroup>
          <h1>{metadata.title}</h1>
          <span>
            <address>{metadata.author}</address> &ndash; <Timestamp timestamp={metadata.date} />
          </span>
        </hgroup>
        <p>{metadata.description}</p>
      </header>
      {metadata.slug === JAM_SLUG ?
        <article className={style["jam"]}>
          {jam && <>
            <p><em>Community roster · Updated {jam.updated}</em></p>
            <p>{jam.intro[0]}</p>
            <p>{jam.intro[1]}</p>
          </>}
          <JamTracker />
          {jam ? <>
            <h2>What we’re building</h2>
            <p>{jam.intro[2]}</p>
            <p>{jam.intro[3]}</p>
            <p><a href="https://www.twitch.tv/blazikin_dev">Watch Randolph on Twitch</a>
              {" · "}<a href={"https://blazium.games/blog/" + JAM_SLUG + "#comments"}>Send a correction</a></p>
            <details className={jamStyles["directory"]}>
              <summary>Creator directory · A to Z</summary>
              {jam.creators.map(c => <section key={c.id}>
                <h3>{c.name}</h3>
                <p>{c.detail}</p>
                {c.pitch && <p>{c.pitch}</p>}
                <nav aria-label={c.name}>{c.links.map(link =>
                  <a key={link.url} href={link.url}>{link.label}</a>)}</nav>
              </section>)}
            </details>
          </> : <p><a href={metadata.content_md}>Read the full article and creator directory in Markdown</a></p>}
        </article> :
        loaderData.sections.length === 2 ?
        <article>
          <div className={style["prose"]} dangerouslySetInnerHTML={{ __html: loaderData.sections[0]! }} />
          <BeaconRun />
          <div className={style["prose"]} dangerouslySetInnerHTML={{ __html: loaderData.sections[1]! }} />
        </article> :
        <article dangerouslySetInnerHTML={{ __html: loaderData.sections[0]! }} />
      }
    </main>
  </>
}
