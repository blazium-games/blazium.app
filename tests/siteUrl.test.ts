// Regression tests for games_internal #201: prerendered pages leaked
// http://localhost:<port>/features.data into canonicals, og:url, hreflang
// alternates, JSON-LD and social image URLs.
//
// Run with `npm test` (Node's built-in runner with type stripping).
import { test } from "node:test";
import assert from "node:assert/strict";
import { LOCALES, localePath } from "../app/i18n/locale.ts";
import {
  findLocalUrls,
  findPublicationLeaks,
  normalizeBasePath,
  pageUrls,
  SITE_ORIGIN,
  siteAssetUrl,
  sitePathname,
  siteUrl,
} from "../app/lib/siteUrl.ts";

const PAGES_BASE = "/blazium.app/";

/** The sitemap's <loc>/<xhtml:link> formula (app/routes/metadata/sitemap.tsx). */
const sitemapUrl = (bare: string, locale: (typeof LOCALES)[number]) => `https://blazium.app${localePath(bare, locale)}`;

const SITEMAP_PATHS = [
  "/",
  "/download",
  "/download/hub",
  "/download/editor",
  "/download/crash-reporter",
  "/features",
  "/platform",
  "/ai-agents",
  "/news",
  "/news/some-article-slug",
  "/brand-kit",
];

test("public origin is https://blazium.app", () => {
  assert.equal(SITE_ORIGIN, "https://blazium.app");
});

test("normalizeBasePath", () => {
  assert.equal(normalizeBasePath("/"), "");
  assert.equal(normalizeBasePath(""), "");
  assert.equal(normalizeBasePath("/blazium.app/"), "/blazium.app");
  assert.equal(normalizeBasePath("blazium.app"), "/blazium.app");
});

test("sitePathname strips single-fetch .data suffixes", () => {
  assert.equal(sitePathname("/features.data"), "/features");
  assert.equal(sitePathname("/_root.data"), "/");
  assert.equal(sitePathname("/blazium.app/_.data", PAGES_BASE), "/");
  assert.equal(sitePathname("/ja.data"), "/ja");
  assert.equal(sitePathname("/ja/features.data"), "/ja/features");
  assert.equal(sitePathname("/news/some-article-slug.data"), "/news/some-article-slug");
  assert.equal(sitePathname("/download/hub.data"), "/download/hub");
});

test("sitePathname leaves non-.data paths alone", () => {
  assert.equal(sitePathname("/features.md"), "/features.md");
  assert.equal(sitePathname("/news/data-driven-games"), "/news/data-driven-games");
  assert.equal(sitePathname("/news/metadata"), "/news/metadata");
  assert.equal(sitePathname("/"), "/");
  assert.equal(sitePathname(""), "/");
});

test("sitePathname normalizes trailing and duplicate slashes", () => {
  assert.equal(sitePathname("/features/"), "/features");
  assert.equal(sitePathname("//features//"), "/features");
  assert.equal(sitePathname("/ja/"), "/ja");
  assert.equal(sitePathname("/download/hub/"), "/download/hub");
});

test("sitePathname strips the GitHub Pages preview subpath", () => {
  assert.equal(sitePathname("/blazium.app/features.data", PAGES_BASE), "/features");
  assert.equal(sitePathname("/blazium.app/_root.data", PAGES_BASE), "/");
  assert.equal(sitePathname("/blazium.app/", PAGES_BASE), "/");
  assert.equal(sitePathname("/blazium.app", PAGES_BASE), "/");
  assert.equal(sitePathname("/blazium.app/ja/features", PAGES_BASE), "/ja/features");
  // Only a whole leading segment is a basename.
  assert.equal(sitePathname("/blazium.application", PAGES_BASE), "/blazium.application");
  // Production (base "/") never strips anything.
  assert.equal(sitePathname("/blazium.app/features", "/"), "/blazium.app/features");
});

test("siteUrl matches the sitemap's trailing-slash convention", () => {
  assert.equal(siteUrl("/"), "https://blazium.app/");
  assert.equal(siteUrl(""), "https://blazium.app/");
  assert.equal(siteUrl("/features"), "https://blazium.app/features");
  assert.equal(siteUrl("/ja"), "https://blazium.app/ja");
  assert.equal(siteUrl("news/x"), "https://blazium.app/news/x");
});

test("prerender request for /features.data yields public canonical and alternates", () => {
  const request = new URL("http://localhost:4173/features.data?_routes=root");
  const { locale, url, alternates } = pageUrls(request.pathname, "/");
  assert.equal(locale, "en");
  assert.equal(url, "https://blazium.app/features");
  assert.equal(alternates.en, "https://blazium.app/features");
  assert.equal(alternates.ja, "https://blazium.app/ja/features");
  assert.equal(alternates["zh-cn"], "https://blazium.app/zh-cn/features");
  assert.equal(alternates["pt-br"], "https://blazium.app/pt-br/features");
});

test("localized root and posts", () => {
  assert.deepEqual(
    { url: pageUrls("/ja.data").url, locale: pageUrls("/ja.data").locale },
    { url: "https://blazium.app/ja", locale: "ja" },
  );
  assert.equal(pageUrls("/_root.data").url, "https://blazium.app/");
  assert.equal(pageUrls("/_root.data").alternates.de, "https://blazium.app/de");

  const post = pageUrls("/fr/news/some-article-slug.data");
  assert.equal(post.locale, "fr");
  assert.equal(post.url, "https://blazium.app/fr/news/some-article-slug");
  assert.equal(post.alternates.en, "https://blazium.app/news/some-article-slug");
  assert.equal(post.alternates["zh-tw"], "https://blazium.app/zh-tw/news/some-article-slug");
});

test("preview build (basename /blazium.app/) still points at production URLs", () => {
  const { locale, url, alternates } = pageUrls("/blazium.app/ko/download/hub.data", PAGES_BASE);
  assert.equal(locale, "ko");
  assert.equal(url, "https://blazium.app/ko/download/hub");
  assert.equal(alternates.en, "https://blazium.app/download/hub");
  assert.equal(alternates.ko, "https://blazium.app/ko/download/hub");
});

test("canonical and alternates equal the sitemap entries for every locale and path", () => {
  for (const bare of SITEMAP_PATHS) {
    for (const locale of LOCALES) {
      const path = localePath(bare, locale);
      for (const requested of [path, `${path === "/" ? "/_root" : path}.data`, `${path}/`]) {
        for (const [pathname, base] of [[requested, "/"], [`/blazium.app${requested}`, PAGES_BASE]] as const) {
          const result = pageUrls(pathname, base);
          assert.equal(result.locale, locale, `${pathname} locale`);
          assert.equal(result.url, sitemapUrl(bare, locale), `${pathname} canonical`);
          for (const alt of LOCALES) {
            assert.equal(result.alternates[alt], sitemapUrl(bare, alt), `${pathname} alternate ${alt}`);
          }
        }
      }
    }
  }
});

test("siteAssetUrl builds public image URLs", () => {
  assert.equal(siteAssetUrl("/images/social.png", "/"), "https://blazium.app/images/social.png");
  assert.equal(siteAssetUrl("images/social.png", "/"), "https://blazium.app/images/social.png");
  assert.equal(siteAssetUrl("/blazium.app/images/social.png", PAGES_BASE), "https://blazium.app/images/social.png");
  assert.equal(siteAssetUrl("/images/social.png", PAGES_BASE), "https://blazium.app/images/social.png");
  assert.equal(
    siteAssetUrl("/images/Brand Kit/Logo/PNG/Blazium_Logo.png", "/"),
    "https://blazium.app/images/Brand%20Kit/Logo/PNG/Blazium_Logo.png",
  );
  // Already-encoded input is not double-encoded.
  assert.equal(
    siteAssetUrl("/images/Brand%20Kit/Logo/PNG/Blazium_Logo.png", "/"),
    "https://blazium.app/images/Brand%20Kit/Logo/PNG/Blazium_Logo.png",
  );
  assert.equal(siteAssetUrl("https://cdn.blazium.app/a.png", "/"), "https://cdn.blazium.app/a.png");
  assert.equal(siteAssetUrl("", "/"), "");
});

test("no helper output ever contains a local URL", () => {
  const inputs = ["/features.data", "/_root.data", "/ja.data", "/blazium.app/features.data", "/news/x.data"];
  for (const input of inputs) {
    const { url, alternates } = pageUrls(input, input.startsWith("/blazium.app") ? PAGES_BASE : "/");
    const all = [url, ...Object.values(alternates)].join(" ");
    assert.deepEqual(findLocalUrls(all), [], input);
    assert.ok(!all.includes(".data"), `${input} kept .data`);
  }
});

test("findLocalUrls detects leaks in prerendered HTML", () => {
  const html = [
    `<link rel="canonical" href="http://localhost:5173/features.data"/>`,
    `<meta property="og:url" content="https://localhost/features"/>`,
    `<link rel="alternate" hrefLang="ja" href="http://127.0.0.1:4173/ja/features"/>`,
    `<script type="application/ld+json">{"url":"http://[::1]:3000/"}</script>`,
    `<meta property="og:image" content="//0.0.0.0:8080/images/social.png"/>`,
  ].join("\n");
  assert.deepEqual(findLocalUrls(html), [
    "http://localhost:5173/features.data",
    "https://localhost/features",
    "http://127.0.0.1:4173/ja/features",
    "http://[::1]:3000/",
    "//0.0.0.0:8080/images/social.png",
  ]);
});

test("findLocalUrls ignores public URLs and look-alike hosts", () => {
  const html = `<link rel="canonical" href="https://blazium.app/features"/>
    <a href="https://localhost.example.com/">x</a>
    <a href="https://mylocalhost.dev/">y</a>
    <p>Run it on localhost.</p>`;
  assert.deepEqual(findLocalUrls(html), []);
});

test("only the literal inline code example may point at the local editor", () => {
  const endpoint = "http://127.0.0.1:6506/mcp";
  assert.deepEqual(findPublicationLeaks("<code>" + endpoint + "</code> `" + endpoint + "`"), []);
  assert.deepEqual(findPublicationLeaks('<link rel="canonical" href="' + endpoint + '" />'), [endpoint]);
  assert.deepEqual(findPublicationLeaks("<code>" + endpoint + "/other</code>"), [endpoint + "/other"]);
});
