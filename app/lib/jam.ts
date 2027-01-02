export const JAM_SLUG = "whos-building-for-asmongolds-ai-game-jam";
export const JAM_BASE = "https://cdn.blazium.online/articles/" + JAM_SLUG;
export const JAM_TRACKER = JAM_BASE + "/index.html";

interface Creator {
  id: string;
  name: string;
  detail: string;
  pitch: string;
  links: { label: string; url: string }[];
}

export interface JamReader {
  updated: string;
  intro: string[];
  creators: Creator[];
}

function safeLink(link: Creator["links"][number]) {
  if (!link || typeof link.label !== "string" || typeof link.url !== "string") return false;
  try {
    const url = new URL(link.url);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch { return false; }
}

export function parseJam(data: unknown): JamReader | null {
  const reader = data as JamReader & { version: number; slug: string };
  if (reader?.version !== 1 || reader.slug !== JAM_SLUG || typeof reader.updated !== "string"
    || !Array.isArray(reader.intro) || reader.intro.length !== 4 || !reader.intro.every(p => typeof p === "string")
    || !Array.isArray(reader.creators) || !reader.creators.length) return null;
  const creators: Creator[] = [];
  for (const c of reader.creators) {
    if (!c || ![c.id, c.name, c.detail, c.pitch].every(s => typeof s === "string") || !Array.isArray(c.links)) return null;
    creators.push({ id: c.id, name: c.name, detail: c.detail, pitch: c.pitch, links: c.links.filter(safeLink) });
  }
  return { updated: reader.updated, intro: reader.intro, creators };
}
