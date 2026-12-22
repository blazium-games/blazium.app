import { useState } from "react";
import { Link } from "react-router";
import { MetaTags } from "comps/metatags";
import { useI18n } from "~/i18n/use-i18n";
import { connectors } from "~/i18n/connectors";
import tips from "~/i18n/connectorTips.json";
import { en } from "~/i18n/pages/en";
import { agents, servers } from "~/data/connectors.json";
import common from "css/hub.module.css";
import style from "css/connectors.module.css";

const hosted = "https://docs.blazium.games/docs/connectors";
const approvals = "https://docs.blazium.games/docs/mcp/approvals";
const permissions = "https://blazium.games/settings/mcp";
const clients = agents.filter(agent => agent.editorCommand);
const other = agents.filter(agent => !agent.editorCommand);
const token = "BLAZIUM_MCP_TOKEN";
const header = "Authorization: Bearer <" + token + ">";

export async function markdown() {
  const t = connectors.en;
  return [
    "# " + t.title, t.description,
    "JustAMCP · `" + servers.editor + "`",
    "1. " + t.open + " [Download the CLI](https://blazium.app/download/cli)\n2. " + t.token + " `" + token + "`\n3. " + t.command,
    "The CLI connects over stdio. For direct Streamable HTTP, set the bearer header in private client settings only. " + header,
    "## " + t.choose,
    ...agents.map(a => [
      "### " + a.name,
      a.editorCommand && "```sh\n" + a.editorCommand + "\n```",
      a.editorPath && "`" + a.editorPath + "`",
      a.editorTip, a.editorCommand && "Ask “" + t.ask + "”",
      a.acp && "ACP preset available.", "[Vendor reference](" + a.docs + ") · " + a.checked,
    ].filter(Boolean).join("\n\n")),
    "## " + en.aiAgents.packsTitle,
    ...en.aiAgents.packs.map(pack => "- **" + pack.name + "** " + pack.body),
    en.aiAgents.agentsBody, en.aiAgents.tools[2]?.body, t.subscription, t.troubleshoot,
    "## Blazium Games", t.platform,
    "- Developer MCP · " + servers.developer + "\n- Player MCP · " + servers.player,
    "[Hosted setup](" + hosted + ") · [Approvals](" + approvals + ") · [Revoke access](" + permissions + ")",
  ].join("\n\n") + "\n";
}

function Command({ value }: { value: string }) {
  const { locale } = useI18n();
  const t = connectors[locale];
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(t.copied);
    } catch {
      setStatus(t.manual);
    }
  }
  return <div className={style["command"]}>
    <code dir="ltr">{value}</code>
    <button type="button" onClick={copy} onBlur={() => setStatus("")} aria-live="polite">{status || t.copy}</button>
  </div>;
}

export default function Connectors() {
  const { locale, p, lp } = useI18n();
  const t = connectors[locale];
  const overview = p.aiAgents;
  const notes: Record<string, string> = locale === "en" ? {} : tips[locale === "es-mx" ? "es-es" : locale];
  return <>
    <MetaTags title={t.title} description={t.description} pageType="WebPage"
      image="/images/ai/social-ai-agents.jpg" imageAlt={t.title} imageWidth={1280} imageHeight={460}
      breadcrumbs={[{ name: overview.nav, path: "/ai-agents" }, { name: t.nav, path: "/connectors" }]} />
    <main className={style["main"]}>
      <header className={style["hero"]}>
        <span className={common["kicker"]}>Blazium Engine · {t.nav}</span>
        <h1>{t.title}</h1>
        <p>{t.description}</p>
        <div className={common["links"]}>
          <a href="#clients">{t.choose}</a>
          <Link to={lp("/ai-agents")}>{overview.nav}</Link>
          <a href="#platform">Blazium Games</a>
        </div>
      </header>
      <section className={style["setup"]}>
        <div>
          <h2>{t.local}</h2>
          <p>JustAMCP · Streamable HTTP</p>
          <code>{servers.editor}</code>
          <code>{header}</code>
        </div>
        <ol>
          <li>{t.open} <Link to={lp("/download/cli")}>blazium-cli ≥ 0.1.34</Link></li>
          <li>{t.token} <code>{token}</code></li>
          <li>{t.command} <code>CLI · stdio</code></li>
        </ol>
      </section>
      <section id="clients">
        <h2>{t.choose}</h2>
        <p>{t.subscription}</p>
        <div className={style["grid"]}>
          {[clients.slice(0, Math.ceil(clients.length / 2)), clients.slice(Math.ceil(clients.length / 2))].map((column, index) => <div key={index}>
          {column.map(a => <details id={a.id} key={a.id}>
            <summary>{a.name}</summary>
            <div>
              {a.id === "gemini" && <p>{t.enterprise}</p>}
              {a.editorCommand.endsWith("--scope global") && <p>{t.global}</p>}
              <Command value={a.editorCommand} />
              <code>{a.editorPath}</code>
              {a.skillsFolder && <p>Skills · <code>{a.skillsFolder}</code></p>}
              <p>{notes[a.id] ?? a.editorTip}</p>
              <blockquote>{t.ask}</blockquote>
              <small>{a.acp && "ACP · "}<a href={a.docs}>{a.name}</a> · {t.reviewed} <time>{a.checked}</time></small>
            </div>
          </details>)}
          </div>)}
        </div>
        <p>{t.troubleshoot}</p>
        <h3>{t.other}</h3>
        <p>Streamable HTTP · <code>{servers.editor}</code> · <code>{header}</code></p>
        <ul>
          {other.map(a => <li key={a.id} id={a.id}>
            <a href={a.docs}>{a.name}</a> · {a.status === "documented" ? t.cloud : t.unknown} · <time>{a.checked}</time>
            {a.status === "not-supported" && <p>{notes[a.id] ?? a.editorTip}</p>}
          </li>)}
        </ul>
      </section>
      <section>
        <h2>{overview.skillsTitle}</h2>
        <p>{overview.packsIntro}</p>
        <dl>
          {overview.packs.map(pack => <div key={pack.name}><dt>{pack.name}</dt><dd>{pack.body}</dd></div>)}
        </dl>
        <h3>{overview.agentsTitle}</h3>
        <p>{overview.agentsBody}</p>
        <h3>Agent Client Protocol</h3>
        <p>{overview.tools[2]?.body}</p>
        <div className={common["links"]}>
          <Link to={lp("/ai-agents") + "#skills"}>@blazium-engine/skills</Link>
          <Link to={lp("/ai-agents") + "#subagents"}>@blazium-engine/subagents</Link>
        </div>
      </section>
      <section id="platform">
        <h2>Blazium Games</h2>
        <p>{t.platform}</p>
        <dl>
          <div><dt>Developer MCP</dt><dd><code>{servers.developer}</code></dd></div>
          <div><dt>Player MCP</dt><dd><code>{servers.player}</code></dd></div>
        </dl>
        <div className={common["links"]}>
          <a href={hosted}>Blazium Games · {t.nav}</a>
          <a href={approvals} lang="en">Approvals</a>
          <a href={permissions} lang="en">Settings → AI tools</a>
        </div>
      </section>
    </main>
  </>;
}
