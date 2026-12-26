// Runs after the build. Takes the source maps out of the build, so nobody can download
// them, and packs what a stack needs into one private file: the server sends it to the
// error store with its key. The sources themselves are left out.
// The same file is in games_nginx and blazium.app: change both.
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { gzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";

export function packSourceMaps(build) {
  const maps = {};
  for (const entry of readdirSync(build, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".map")) continue;
    const path = join(entry.parentPath, entry.name);
    const file = relative(build, path).split(sep).join("/").replace(/^client\//, "").slice(0, -".map".length);
    if (/^(?:assets|server)\/[\w./-]+\.js$/.test(file)) {
      const { sources, names, mappings } = JSON.parse(readFileSync(path, "utf8"));
      if (mappings) maps[file] = { sources, names, mappings };
    }
    rmSync(path);
  }
  const packed = gzipSync(JSON.stringify(maps), { level: 9 });
  writeFileSync(join(build, "source-maps.json.gz"), packed);
  return { files: Object.keys(maps).length, bytes: packed.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { files, bytes } = packSourceMaps("build");
  if (!files) throw new Error("The build has no source maps. Set build.sourcemap to \"hidden\" in vite.config.ts.");
  console.log(`Packed the source maps of ${files} files (${Math.round(bytes / 1024)} KB)`);
}
