import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES } from "../app/i18n/locale.ts";
import type { PageCopy } from "../app/i18n/pages/en.ts";

for (const locale of LOCALES) {
  test(locale + " explains optional capture, consent and exact build identity", async () => {
    const catalog = await import("../app/i18n/pages/" + locale + ".ts");
    const [copy] = Object.values(catalog) as PageCopy[];
    assert.ok(copy);
    assert.match(copy.dataConsent.editor, /--analytics=declined/);
    assert.match(copy.dataConsent.editor, /BLAZIUM_CRASH_REPORTER_ENABLED=0/);
    assert.match(copy.dataConsent.hub, /Settings → Privacy/);
    assert.match(copy.dataConsent.reporter, /Discard/);
    const setup = copy.crashReporter.setup.join(" ");
    for (const key of ["Windows", "Linux", "crash_reporter=yes", "upload_mode=Sidecar", "require_user_consent=true", "app_id", "build_id", "endpoint"]) {
      assert.ok(setup.includes(key), key);
    }
    assert.ok(copy.platform.dev.find(row => row.id === "builds")?.body.includes("chauffeur symbols"));
    assert.ok(copy.migrate.compareRows.some(row => row.blazium.includes("Windows") && row.blazium.includes("Linux")));
    const file = locale === "en" ? "app/data/features.ts" : "app/i18n/features." + locale + ".ts";
    const features = readFileSync(file, "utf8");
    assert.match(features, /crash_reporter=yes/);
    assert.match(features, /analytics=yes/);
    assert.match(features, /Analytics\.flush\(\)/);
  });
}
