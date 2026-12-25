import { copyFileSync, existsSync, readdirSync, readFileSync, cpSync, rmSync } from "node:fs";
import { join, relative } from "node:path";
import type { Config } from "@react-router/dev/config";
import { loadArticles } from "./app/lib/articlesRss";
import { findPublicationLeaks, SITE_ORIGIN } from "./app/lib/siteUrl";

const isPagesPreview = process.env["GITHUB_PAGES"] === "true";
const pagesBase = "/blazium.app/";

const prerender = [
  "/llms-full.txt",
  "/.well-known/agent-skills/index.json",
  "/data",
  "/data.md",
  "/features",
  "/game-health",
  "/platform",
  "/ai-agents",
  "/connectors",
  "/sponsors",
  "/developers",
  "/brand-kit",
  "/features.md",
  "/game-health.md",
  "/platform.md",
  "/ai-agents.md",
  "/connectors.md",
  "/sponsors.md",
  "/developers.md",
  "/brand-kit.md",
]

const pagesPrerender = [
  ...prerender,
  "/",
  "/download",
  "/download/editor",
  "/download/hub",
  "/download/cli",
  "/download/toolchain",
  "/download/crash-reporter",
  "/changelog",
  "/news",
  "/llms.txt",
  "/sitemap.xml",
  "/index.md",
  "/download.md",
  "/download/editor.md",
  "/download/hub.md",
  "/download/cli.md",
  "/download/toolchain.md",
  "/download/crash-reporter.md",
  "/changelog.md",
  "/news.md",
];

async function getArticlesSlugs() {
  const index = await loadArticles();
  return index?.items.map(article => article.slug) ?? [];
}

function flattenPagesOutput(clientDir: string) {
  const siteDir = join(clientDir, "blazium.app");
  const indexPath = join(siteDir, "index.html");
  if (!existsSync(indexPath)) return;

  // GitHub Pages project sites already prefix URLs with /repo-name/.
  // Flatten basename output so index.html lives at the artifact root.
  for (const entry of readdirSync(siteDir)) {
    cpSync(join(siteDir, entry), join(clientDir, entry), { recursive: true, force: true });
  }
  rmSync(siteDir, { recursive: true, force: true, maxRetries: 3 });

  const rootIndex = join(clientDir, "index.html");
  if (existsSync(rootIndex)) {
    copyFileSync(rootIndex, join(clientDir, "404.html"));
  }
}

function listHtmlFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listHtmlFiles(path);
    return entry.isFile() && entry.name.endsWith(".html") ? [path] : [];
  });
}

/** Prerender runs against http://localhost:<port>; none of that may reach published HTML. */
function assertNoLocalUrls(clientDir: string) {
  const leaks = listHtmlFiles(clientDir).flatMap((file) =>
    findPublicationLeaks(readFileSync(file, "utf8")).map((url) => `  ${relative(clientDir, file)}: ${url}`),
  );
  if (leaks.length) {
    throw new Error(`Prerendered HTML contains localhost URLs (expected ${SITE_ORIGIN}):\n${leaks.join("\n")}`);
  }
}

export default {
  ssr: true,
  basename: isPagesPreview ? pagesBase : "/",
  routeDiscovery: { mode: isPagesPreview ? "initial" : "lazy" },
  async prerender() {
    let articlesSlugs = await getArticlesSlugs();
    return [
      ...(isPagesPreview ? pagesPrerender : prerender),
      ...articlesSlugs.map((s) => `/news/${s}`),
      ...(isPagesPreview ? articlesSlugs.map((s) => `/news/${s}.md`) : []),
    ];
  },
  buildEnd(args) {
    if (!args.viteConfig.isProduction) return;

    const clientDir = join(process.cwd(), "build", "client");
    if (isPagesPreview) flattenPagesOutput(clientDir);
    assertNoLocalUrls(clientDir);
  },
  allowedActionOrigins: process.env["NODE_ENV"] === "development" ? [] : [
    "squid-app-bpdbo.ondigitalocean.app",
    "blazium.app",
  ],
} satisfies Config;
