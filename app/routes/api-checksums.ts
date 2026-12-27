import type { Route } from "./+types/api-checksums";
import { getBuildsData } from "../components/builds_data.server.ts";

async function templateMetadata(base: string, name: string) {
  const response = await fetch(base + name, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error("Template metadata unavailable");
  return response.json();
}

export async function loader({ params }: Route.LoaderArgs) {
  const { channel, version } = params;
  if ((channel !== "release" && channel !== "nightly") || !/^\d+\.\d+\.\d+$/.test(version)) {
    return new Response("Unknown build", { status: 404 });
  }

  const builds = await getBuildsData();
  const build = builds[channel].find(entry => entry.version === version);
  if (!build) return new Response("Unknown build", { status: 404 });

  // Use the same editor catalog as the picker. The CDN checksum.txt may
  // contain only the export templates, and its hashes use SHA-512.
  const base = `https://cdn.blazium.app/${channel}/${version}/`;
  const unavailable = () => new Response("Checksums unavailable. Please try again later.", {
    status: 503, headers: { "Cache-Control": "no-store" },
  });
  try {
    let templates = await templateMetadata(base, "templates.json");
    // Older builds list individual files here and keep archive hashes separately.
    if (Array.isArray(templates)) templates = await templateMetadata(base, "details.json");

    const files = new Map<string, string>();
    for (const { filename, sha256 } of build.editors) {
      if (!filename.startsWith(`BlaziumEditor_v${version}_`) || !/^[\w.-]+\.zip$/.test(filename) || files.has(filename)) {
        return unavailable();
      }
      files.set(filename, sha256);
    }
    if (files.size === 0) return unavailable();
    for (const [key, prefix] of [["base", ""], ["mono", "mono_"]] as const) {
      const filename = `Blazium_v${version}_${prefix}export_templates.tpz`;
      const archive = templates?.[key];
      if (archive?.filename !== filename) return unavailable();
      files.set(filename, archive.checksum?.["256"]);
    }

    const lines = [`# SHA-256  Blazium ${channel} ${version}`];
    for (const [filename, hash] of files) {
      if (typeof hash !== "string" || !/^[0-9a-f]{64}$/i.test(hash)) return unavailable();
      lines.push(`${hash}  ${filename}`);
    }
    return new Response(lines.join("\n") + "\n", {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return unavailable();
  }
}
