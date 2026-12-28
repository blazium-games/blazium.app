import { useEffect, useState } from "react";
import { Link } from "react-router";
import { MetaTags } from "comps/metatags";
import style from "css/tools.module.css";
import { LINKS } from "~/data/links";
import { cookies, STORED } from "~/i18n/cookies";
import { en } from "~/i18n/pages/en";
import { useI18n } from "~/i18n/use-i18n";
import { allowPageHealth, pageHealthAllowed } from "~/lib/pageHealthChoice";

// The tick box, and with it the stored answer, only exists where the reports go somewhere.
const stored = STORED.filter(({ row }) => row !== "health" || import.meta.env.VITE_PAGE_HEALTH_URL);

export async function markdown() {
  const t = en.dataConsent;
  const c = cookies.en;
  return `# ${t.title}

## [Blazium Editor](/download/editor)

${t.editor}

## [Blazium Hub](/download/hub)

${t.hub}

## [${en.crashReporter.name}](/download/crash-reporter)

${en.crashReporter.description}

${t.reporter}

[Blazium Games crash reporting guide](${LINKS.crashGuide})

## ${c.nav}

${c.intro}

| ${c.head.name} | ${c.head.purpose} | ${c.head.lifetime} | ${c.head.consent} |
| --- | --- | --- | --- |
${stored.map(({ name, kind, row }) => `| \`${name}\` (${c.kinds[kind]}) | ${c.rows[row].purpose} | ${c.rows[row].lifetime} | ${c.no} |`).join("\n")}
`;
}

function SiteChoice() {
  const { p, locale } = useI18n();
  const t = p.dataConsent;
  const [allowed, setAllowed] = useState(false);
  useEffect(() => setAllowed(pageHealthAllowed()), []);
  return (
    <section>
      <h2>{t.siteTitle}</h2>
      <p>{t.site}</p>
      <label className={style["choice"]}>
        <input type="checkbox" checked={allowed} onChange={event => {
          allowPageHealth(event.target.checked);
          setAllowed(pageHealthAllowed());
        }} />
        {t.siteChoice}
      </label>
      <p><a href="#cookies">{cookies[locale].link}</a></p>
    </section>
  );
}

// On a phone each row becomes a block. The roles keep it a table for screen readers there.
function CookieList() {
  const c = cookies[useI18n().locale];
  return (
    <section id="cookies" aria-labelledby="cookies-title">
      <h2 id="cookies-title">{c.nav}</h2>
      <p>{c.intro}</p>
      <table className={style["cookies"]} role="table" aria-labelledby="cookies-title">
        <thead role="rowgroup">
          <tr role="row">
            {Object.values(c.head).map(head => <th key={head} role="columnheader" scope="col">{head}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {stored.map(({ name, kind, row }) => (
            <tr key={name} role="row">
              <th role="rowheader" scope="row"><code>{name}</code> <small>{c.kinds[kind]}</small></th>
              <td role="cell">{c.rows[row].purpose}</td>
              <td role="cell" data-label={c.head.lifetime}>{c.rows[row].lifetime}</td>
              <td role="cell" data-label={c.head.consent}>{c.no}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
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
      {import.meta.env.VITE_PAGE_HEALTH_URL && <SiteChoice />}
      <CookieList />
    </main>
  </>;
}
