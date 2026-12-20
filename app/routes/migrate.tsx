import type { Route } from "./+types/migrate";
import style from "css/hub.module.css";
import own from "css/platform.module.css";
import mig from "css/migrate.module.css";
import { Link, useRouteLoaderData } from "react-router";
import { MetaTags } from "comps/metatags";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";
import { en as copy } from "~/i18n/pages/en";
import { faqNode } from "~/lib/schema";
import { LINKS } from "~/data/links";

export async function markdown() {
  const t = copy.migrate;
  return `> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# ${t.title}

${t.intro}

![${t.heroAlt}](/images/migrate/convert-prompt.webp)

## ${t.whyTitle}

${t.why.map(x => `- **${x.title}**: ${x.body}`).join("\n")}

## ${t.compareTitle}

${t.compareIntro}

| ${t.compareHeaders.join(" | ")} |
|---|---|---|---|
${t.compareRows.map(r => `| ${r.feature} | ${r.godot} | ${r.redot} | ${r.blazium} |`).join("\n")}

${t.compareNote}

## ${t.lineTitle}

${t.lineIntro}

| ${t.lineHeaders.join(" | ")} |
|---|---|---|
${t.lines.map(l => `| ${l.from} | ${l.to} | ${l.note} |`).join("\n")}

## ${t.stepsTitle}

${t.steps.map((x, i) => `${i + 1}. **${x.title}**: ${x.body}`).join("\n")}

## ${t.keepsTitle}

${t.keeps.map(x => `- ${x}`).join("\n")}

## ${t.caveatsTitle}

${t.caveats.map(x => `- ${x}`).join("\n")}

## ${t.docsTitle}

${t.docsBody} ${LINKS.documentation}

## ${t.faqTitle}

${t.faq.map(f => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
}

export default ({ }: Route.ComponentProps) => {
  const { m, p, lp } = useI18n();
  const t = p.migrate;
  const origin = (useRouteLoaderData("root") as { origin?: string } | undefined)?.origin ?? "https://blazium.app";
  const url = `${origin}${lp("/migrate")}`;
  return <>
    <MetaTags
      title={t.title}
      description={t.description}
      image="/images/migrate/convert-prompt.webp"
      imageAlt={t.heroAlt}
      imageWidth={1600}
      imageHeight={873}
      pageType="WebPage"
      breadcrumbs={[{ name: t.nav, path: "/migrate" }]}
      jsonLd={[faqNode(url, t.faq)]}
    />
    <main className={style["main"]}>
      <header className={style["hero"]}>
        <div>
          <span className={style["kicker"]}>{t.kicker}</span>
          <h1>{t.heading}</h1>
          <p className={style["tagline"]}>{t.tagline}</p>
          <p>{t.intro}</p>
          <div className={own["actions"]}>
            <Link to={lp("/download/hub")} className="button">{t.getHub}</Link>
            <Link to="#steps" className="button secondary">{t.readSteps}</Link>
          </div>
        </div>
        <figure className={own["figure"]}>
          <img src={publicAsset("/images/migrate/convert-prompt.webp")} alt={t.heroAlt} width={1600} height={873} fetchPriority="high" />
          <figcaption>{t.heroCaption}</figcaption>
        </figure>
      </header>

      <section className={own["group"]} aria-labelledby="why">
        <h2 id="why">{t.whyTitle}</h2>
        <ul className={own["cards"]}>
          {t.why.map(x => <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>)}
        </ul>
      </section>

      <section className={own["group"]} aria-labelledby="compare">
        <h2 id="compare">{t.compareTitle}</h2>
        <p>{t.compareIntro}</p>
        <div className={own["tableWrap"]}>
          <table className={`${own["plans"]} ${mig["compare"]}`}>
            <thead>
              <tr>{t.compareHeaders.map(h => <th scope="col" key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {t.compareRows.map(r => (
                <tr key={r.feature}>
                  <th scope="row">{r.feature}</th>
                  <td>{r.godot}</td>
                  <td>{r.redot}</td>
                  <td>{r.blazium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={mig["note"]}>{t.compareNote}</p>
      </section>

      <section className={own["group"]} aria-labelledby="lines">
        <h2 id="lines">{t.lineTitle}</h2>
        <p>{t.lineIntro}</p>
        <div className={own["tableWrap"]}>
          <table className={own["plans"]}>
            <thead>
              <tr>{t.lineHeaders.map(h => <th scope="col" key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {t.lines.map(l => (
                <tr key={l.from}>
                  <th scope="row">{l.from}</th>
                  <td>{l.to}</td>
                  <td>{l.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={style["features"]} aria-labelledby="steps">
        <article>
          <div>
            <h2 id="steps">{t.stepsTitle}</h2>
            <ol className={own["list"]}>
              {t.steps.map(x => <li key={x.title}><strong>{x.title}</strong>: {x.body}</li>)}
            </ol>
          </div>
          <img src={publicAsset("/images/hub/editors.webp")} alt={t.hubAlt} loading="lazy" />
        </article>
      </section>

      <section className={style["columns"]}>
        <div>
          <h2>{t.keepsTitle}</h2>
          <ul className={own["list"]}>{t.keeps.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2>{t.caveatsTitle}</h2>
          <ul className={own["list"]}>{t.caveats.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section className={style["columns"]}>
        <div>
          <h2>{t.docsTitle}</h2>
          <p>{t.docsBody}</p>
          <div className={own["actions"]}>
            <Link to={LINKS.documentation} className="button">{t.docsLink}</Link>
            <Link to={lp("/features")} className="button secondary">{t.featuresLink}</Link>
          </div>
        </div>
        <div>
          <h2>{t.faqTitle}</h2>
          <div className={style["faq"]}>
            {t.faq.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <nav className={style["other"]}>
        <span>{t.other}</span>
        <Link to={lp("/download/hub")} className="button secondary">Blazium Hub</Link>
        <Link to={lp("/download/cli")} className="button secondary">blazium-cli</Link>
        <Link to={lp("/ai-agents")} className="button secondary">{p.aiAgents.nav}</Link>
        <Link to={lp("/download")} className="button">{m.nav.download}</Link>
      </nav>
    </main>
  </>
}
