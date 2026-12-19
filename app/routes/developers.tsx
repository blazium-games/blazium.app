import type { Route } from "./+types/developers";
import style from "css/developers.module.css";
import { MetaTags } from "comps/metatags";
import type { Developer } from "~/types";
import { developers } from "~/data/developers";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";

const DEVS = developers.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);

export async function markdown() {
  const content = 
`> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Blazium Games

We are a group of passionate programmers and artists driven by our love of videogames.

${DEVS.map(dev =>
`## ${dev.name} (${dev.roles.join(", ")})\n` +
`${dev.altName ? `\nAlso known as: ${dev.altName}\n` : ""}` +
`${dev.image ? `\n![](${dev.image})\n` : ""}`
).join("\n")}
`;
  return content;
}

function DevCard({ data }: { data: Developer }) {
  const { m } = useI18n();
  return (
    <article className={style["devcard-article"]} title={data.name}>
      <img
        src={data.image ?? publicAsset("images/developers/placeholder.svg")}
        alt={`${data.name}`}
      />
      <hgroup>
        <h2>{data.name}</h2>
        {data.altName && <span>{data.altName}</span>}
      </hgroup>
      <ol>{data.roles.map(role => <li key={role}><small>{m.roles[role]}</small></li>)}</ol>
    </article>
  )
}

export default ({ }: Route.ComponentProps) => {
  const { m } = useI18n();
  return <>
    <MetaTags
      title={m.developers.title}
      description={m.developers.description}
      pageType="AboutPage"
      breadcrumbs={[{ name: m.developers.title, path: "/developers" }]}
    />
    <main className={style["main"]}>
      <h1>{m.developers.heading}</h1>
      <p>{m.developers.description}</p>
      <section>
        {DEVS.map(dev => <DevCard key={dev.name} data={dev} />)}
      </section>
    </main>
  </>
}