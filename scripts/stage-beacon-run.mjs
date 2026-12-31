// Stage the Web export and the matching two downloads from the articles workspace.
// Run from blazium.app with the export root, offline build and article folder as args.
import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const [exportsRoot, offline, article] = process.argv.slice(2);
if (!article) throw new Error("Expected <exports root> <offline folder> <article directory>");
const dest = fileURLToPath(new URL("../public/beacon-run/", import.meta.url));
await mkdir(dest, { recursive: true });
for (const name of ["Beacon-Run-source.zip", "Beacon-Run-Windows.zip"]) {
  await copyFile(join(offline, name), join(dest, name));
}
await cp(join(offline, "licenses"), join(dest, "licenses"), { recursive: true });
await copyFile(join(article, "review/scenes/port0.png"), join(dest, "poster.png"));
const web = join(exportsRoot, "web");
for (const name of ["index.js", "index.pck"]) await copyFile(join(web, name), join(dest, name));
const wasm = await readFile(join(web, "index.wasm"));
await writeFile(join(dest, "index.wasm.gz"), gzipSync(wasm, { level: 6 }));
