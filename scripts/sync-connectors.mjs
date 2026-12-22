// Keep client capabilities in games_docs. Generate each site's public subset at build time.
import { readFile, writeFile } from "node:fs/promises";

const canonical = "https://raw.githubusercontent.com/blazium-games/games_docs/master/connectors.json";
const target = new URL("../app/data/connectors.json", import.meta.url);
const source = process.env.CONNECTORS_SOURCE;
const catalog = source ? JSON.parse(await readFile(source, "utf8")) : await fetch(canonical, {
  signal: AbortSignal.timeout(30000),
}).then(response => {
  if (!response.ok) throw new Error("Connector catalog HTTP " + response.status);
  return response.json();
});
if (catalog.version !== 1 || !catalog.agents.length) throw new Error("Unsupported connector catalog");
const ids = new Set();
for (const agent of catalog.agents) {
  if (!/^[a-z0-9-]+$/.test(agent.id) || ids.has(agent.id)) throw new Error("Invalid connector ID " + agent.id);
  ids.add(agent.id);
  const stamp = Date.parse(agent.checked);
  if (!Number.isFinite(stamp) || Date.now() - stamp > 91 * 86400000) {
    throw new Error("Vendor review overdue for " + agent.id + " in games_docs/connectors.json");
  }
}
const agents = catalog.agents.map(({ id, name, docs, checked, status, editorCommand, editorPath, editorTip, acp, skillsFolder }) =>
  ({ id, name, docs, checked, status, editorCommand, editorPath: editorPath || "", editorTip, acp, skillsFolder: skillsFolder || "" }));
const output = JSON.stringify({ servers: catalog.servers, agents }, null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (output !== await readFile(target, "utf8")) throw new Error("Run node scripts/sync-connectors.mjs to refresh the connector profiles");
} else {
  await writeFile(target, output);
}
