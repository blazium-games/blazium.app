import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { cookies, STORED } from "../app/i18n/cookies.ts";
import { localeCookie, LOCALES } from "../app/i18n/locale.ts";

const stores = /document\.cookie\s*=|Set-Cookie|(?:localStorage|sessionStorage)\s*[.[]|indexedDB|caches\.open|serviceWorker/i;

test("the list has every value that the code of the site keeps in a browser", () => {
  const files = readdirSync("app", { recursive: true, encoding: "utf8" })
    .map(file => file.replaceAll("\\", "/"))
    .filter(file => /\.(tsx?|js)$/.test(file) && !file.startsWith("i18n/pages/") && stores.test(readFileSync("app/" + file, "utf8")));
  // Whoever adds a file here also adds what it stores to STORED.
  assert.deepEqual(files.sort(), ["lib/pageHealthChoice.ts", "routes/layout.tsx"]);
  const names = STORED.map(entry => entry.name);
  assert.ok(names.includes(localeCookie("de").split("=")[0]!));
  const choice = readFileSync("app/lib/pageHealthChoice.ts", "utf8").match(/CHOICE = "([^"]+)"/)![1]!;
  assert.ok(names.includes(choice));
  assert.equal(new Set(names).size, names.length);
});

test("the list says how long the language cookie stays", () => {
  assert.match(localeCookie("de"), /Max-Age=31536000/);
  assert.equal(cookies.en.rows.locale.lifetime, "1 year");
});

for (const locale of LOCALES) {
  test(locale + " has the whole cookie list in its own words", () => {
    const copy = cookies[locale];
    for (const { row } of STORED) assert.ok(copy.rows[row].purpose && copy.rows[row].lifetime, row);
    for (const name of ["Cloudflare", "DigitalOcean", "blazium.app", "cdn.blazium.app"]) {
      assert.ok(copy.rows.cloudflare.purpose.includes(name), name);
    }
    assert.match(copy.rows.cloudflare.lifetime, /30/);
    assert.equal(new Set(Object.values(copy.head)).size, 4);
    if (locale !== "en") assert.notEqual(copy.intro, cookies.en.intro);
  });
}
