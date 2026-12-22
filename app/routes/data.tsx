import { Link } from "react-router";
import { MetaTags } from "comps/metatags";
import style from "css/tools.module.css";
import { LINKS } from "~/data/links";
import { en } from "~/i18n/pages/en";
import { useI18n } from "~/i18n/use-i18n";

export async function markdown() {
  const t = en.dataConsent;
  return `# ${t.title}

## [Blazium Editor](/download/editor)

${t.editor}

## [Blazium Hub](/download/hub)

${t.hub}

## [${en.crashReporter.name}](/download/crash-reporter)

${en.crashReporter.description}

${t.reporter}

[Blazium Games crash reporting guide](${LINKS.crashGuide})
`;
}

export default function DataConsent() {
  const { m, p, lp } = useI18n();
  const t = p.dataConsent;
  return <>
    <MetaTags
      title={t.title}
      description={t.editor}
      pageType="WebPage"
      breadcrumbs={[{ name: t.title, path: "/data" }]}
    />
    <main className={style["privacy"]}>
      <h1>{t.title}</h1>
      <section>
        <h2><Link to={lp("/download/editor")}>{m.download.standaloneEditor}</Link></h2>
        <p>{t.editor}</p>
      </section>
      <section>
        <h2><Link to={lp("/download/hub")}>Blazium Hub</Link></h2>
        <p>{t.hub}</p>
      </section>
      <section>
        <h2><Link to={lp("/download/crash-reporter")}>{p.crashReporter.name}</Link></h2>
        <p>{p.crashReporter.description}</p>
        <p>{t.reporter}</p>
        <a href={LINKS.crashGuide}>Blazium Games · {m.nav.documentation}</a>
      </section>
    </main>
  </>;
}
