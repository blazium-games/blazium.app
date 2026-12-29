import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { gameHealth } from "../app/i18n/gameHealth.ts";
import { LOCALES } from "../app/i18n/locale.ts";
import type { PageCopy } from "../app/i18n/pages/en.ts";

const ENDPOINT = "https://api.blazium.online/api/v1/public/crashes";
// Screens the Hub draws only from its demo data.
const DEMO_ONLY = ["dashboard-overview", "dashboard-analytics", "dashboard-bug-tickets", "poster-crash-window", "poster-bug-window"];

const files = readdirSync("app/i18n/pages").filter(name => name !== "index.ts");
const pages: [string, PageCopy][] = await Promise.all(files.map(async name =>
  [name, Object.values(await import(`../app/i18n/pages/${name}`))[0] as PageCopy] as [string, PageCopy]));

test("every language explains crash setup without a secret or a server", () => {
  assert.equal(pages.length, 15);
  for (const [name, page] of pages) {
    const setup = page.crashReporter.setup;
    assert.equal(setup.length, 5, name);
    assert.ok(setup[0]!.includes("0.9.125") && setup[0]!.includes("crash_reporter=yes"), name);
    assert.ok(page.crashReporter.coverage[0]!.where.includes("0.9.125"), name);
    assert.ok(setup[2]!.includes(`endpoint=${ENDPOINT}`), name);
    assert.ok(setup[3]!.includes("app_id") && setup[3]!.includes("build_id"), name);
    assert.ok(page.crashReporter.serverNote.includes("Send reports"), name);
    assert.equal(page.crashReporter.coverage.length, 4, name);
    assert.match(page.crashReporter.coverage[0]!.where, /Windows.*Linux.*macOS.*0\.9\.155.*iOS.*0\.9\.182.*Android/, name);
  }
});

test("pages do not show Hub screens that real projects never see", () => {
  for (const [name, page] of pages)
    for (const item of page.hub.gallery) assert.ok(!DEMO_ONLY.includes(item.file), `${name} ${item.file}`);
  const en = pages.find(([name]) => name === "en.ts")![1];
  for (const text of [en.hub.features.find(item => item.id === "tickets")!.body, en.platform.hubBody])
    assert.match(text, /Stack traces and logs are on (the website|your Blazium Games dashboard)\./);
  for (const route of ["download-hub", "platform"]) {
    const source = readFileSync(`app/routes/${route}.tsx`, "utf8");
    for (const file of DEMO_ONLY) assert.ok(!source.includes(file), `${route} ${file}`);
  }
});

test("every language says which export templates have crash reports and analytics", () => {
  const sources = ["app/data/features.ts", ...readdirSync("app/i18n").filter(name => /^features\..+\.ts$/.test(name) && name !== "features.ts").map(name => `app/i18n/${name}`)];
  assert.equal(sources.length, 15);
  for (const path of sources) {
    const text = readFileSync(path, "utf8");
    assert.doesNotMatch(text, /(?:crash_reporter|analytics)=yes/, path);
    assert.equal(text.match(/description: "[^"]*0\.9\.125[^"]*"/g)?.length, 2, path);
    assert.match(text, /description: "[^"]*Windows[^"]*macOS[^"]*0\.9\.155[^"]*0\.9\.182[^"]*"/, path);
  }
});

test("every language has the page about running games, with the same steps and numbers", () => {
  for (const locale of LOCALES) {
    const copy = gameHealth[locale];
    assert.deepEqual([copy.cards.length, copy.shots.length, copy.start.length], [6, 3, 5], locale);
    for (const name of ["Connect Project to Blazium Games", "Set up reporting for this project", "0.9.125", "chauffeur build", "Send test report"])
      assert.ok(copy.start.join(" ").includes(name), `${locale} ${name}`);
    assert.match(copy.cards[0]!.body, /Windows.*Linux.*macOS.*iOS.*Android 12/, locale);
    assert.match(copy.start.join(" "), /macOS.*Android.*0\.9\.155.*iOS.*0\.9\.182.*upload_mode=InEngine.*android_exit_record=true/, locale);
    assert.match(copy.history, /Free.*45.*Grow.*Scale.*5/, locale);
  }
});
