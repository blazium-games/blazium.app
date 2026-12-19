import type { Route } from "./+types/sponsors";
import style from "css/sponsors.module.css";
import { MetaTags } from "comps/metatags";
import { Link } from "react-router";
import { sponsors } from "data/sponsors";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";

export async function markdown() {
  const content =
`> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Sponsors of Blazium Games

${sponsors.map(s => `- [${s.name}](${s.url})`).join("\n")}

> If you are interested in a sponsorship, please write to <mailto:business@divine.games>
`;
  return content;
}

export default ({ }: Route.ComponentProps) => {
  const { m, p } = useI18n();
  return <>
    <MetaTags
      title={m.sponsors.title}
      description={p.seo.sponsorsDescription}
      breadcrumbs={[{ name: m.sponsors.title, path: "/sponsors" }]}
    />
    <main className={style["main"]}>
      <h1>{m.sponsors.title}</h1>
      <section>
        {sponsors.map(s => (
          <Link key={s.name} to={s.url} title={s.name} target="_blank">
            <img src={publicAsset(`images/sponsors/${s.img}`)} alt={s.name} />
          </Link>
        ))}
      </section>
      <p>
        {m.sponsors.interestLead}<Link to="mailto:business@divine.games">business@divine.games</Link>{m.sponsors.interestTail}
      </p>
    </main>
  </>
}