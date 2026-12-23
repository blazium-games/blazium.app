import assert from "node:assert/strict";
import { test } from "node:test";
import { pageReport } from "../app/lib/pageReport.ts";
import { LOCALES } from "../app/i18n/locale.ts";

test("issue draft uses only public route names and a numeric status", () => {
  for (const path of ["/redeem/secret", "/approve/secret", "/person@example.com", "/%40example.com", "//other.example/secret"]) {
    const url = new URL(pageReport(path + "?token=secret#private", NaN));
    assert.equal(url.origin + url.pathname, "https://github.com/blazium-games/blazium.app/issues/new");
    assert.match(url.searchParams.get("body")!, /Page: https:\/\/blazium\.app\/\[unknown\]/);
    assert.match(url.searchParams.get("body")!, /Error: 500/);
    assert.doesNotMatch(decodeURIComponent(url.search), /secret|token|example|private#|person/);
  }
  assert.match(new URL(pageReport("/news/name@example.com", 404)).searchParams.get("body")!, /news\/\[article\]/);
});

test("localized routes keep the public page name and language without private parameters", () => {
  for (const locale of LOCALES) {
    const path = (locale === "en" ? "" : "/" + locale) + "/features?email=secret";
    const url = new URL(pageReport(path, 503));
    const body = url.searchParams.get("body")!;
    assert.ok(body.includes("Page: https://blazium.app/features\nLanguage: " + locale + "\nError: 503"));
    assert.doesNotMatch(body, /email|secret/);
  }
});
