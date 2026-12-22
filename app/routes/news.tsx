import type { Route } from "./+types/news";
import style from "css/news.module.css";
import { MetaTags } from "comps/metatags";
import type { ArticleIndexData } from "~/types";
import { Link } from "react-router";
import { FaRss } from "react-icons/fa6";
import { ARTICLES_RSS_URL, loadArticles } from "~/lib/articlesRss";
import { publishedDate } from "~/lib/publishedDate";
import { useI18n } from "~/i18n/use-i18n";

export async function loader({ }: Route.LoaderArgs) {
  return loadArticles();
}

export async function markdown() {
  const index = await loader({} as Route.LoaderArgs);
  const content = 
`> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# The latest Blazium Games news

${index?.items.map(entry => `- [${entry.title}](/news/${entry.slug}): ${entry.description}`).join("\n")}
`;
  return content;
}

export function ArticleCard({ data }: { data: ArticleIndexData }) {
  const { lp, intl } = useI18n();
  return (
    <article className={style["article"]}>
      <Link to={lp(`/news/${data.slug}`)}>
        <img src={data.cover} alt="" loading="lazy" />
      </Link>
      <Link to={lp(`/news/${data.slug}`)}><h2>{data.title}</h2></Link>
      <p>{truncateText(data.description, 120)}</p>
      <time dateTime={data.date}>{
        publishedDate(data.date, intl)
      }</time>
    </article>
  )
}

function truncateText(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}…`;
}

export default ({ loaderData }: Route.ComponentProps) => {
  const { m, p } = useI18n();
  return <>
    <MetaTags
      title={m.news.title}
      description={p.seo.newsDescription(loaderData?.count ?? 0)}
      pageType="CollectionPage"
      breadcrumbs={[{ name: m.news.title, path: "/news" }]}
    />
    <main className={style["main"]}>
      <h1>{m.news.title}</h1>
      <Link to={ARTICLES_RSS_URL} className="button secondary"><FaRss />RSS</Link>
      {loaderData?.items.map(entry => <ArticleCard key={entry.slug} data={entry} />)}
    </main>
  </>
}