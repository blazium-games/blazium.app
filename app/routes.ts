import { type RouteConfig, type RouteConfigEntry, index, prefix, route, layout } from "@react-router/dev/routes";
import { LOCALES } from "./i18n/locale";

import { markdownPaths } from "./lib/markdownPaths";

function pageRoutes(id: string): RouteConfigEntry[] {
  return [
    index("routes/home.tsx", { id: `${id}-home` }),

    ...prefix("download", [
      index("routes/download.tsx", { id: `${id}-download` }),
      route("editor", "routes/download-editor.tsx", { id: `${id}-download-editor` }),
      route("hub", "routes/download-hub.tsx", { id: `${id}-download-hub` }),
      route("cli", "routes/download-cli.tsx", { id: `${id}-download-cli` }),
      route("toolchain", "routes/download-toolchain.tsx", { id: `${id}-download-toolchain` }),
      route("crash-reporter", "routes/download-crash-reporter.tsx", { id: `${id}-download-crash-reporter` }),
    ]),
    ...prefix("news", [
      index("routes/news.tsx", { id: `${id}-news` }),
      route(":slug", "routes/article.tsx", { id: `${id}-article` }),
    ]),

    route("data", "routes/data.tsx", { id: `${id}-data` }),
    route("features", "routes/features.tsx", { id: `${id}-features` }),
    route("game-health", "routes/game-health.tsx", { id: `${id}-game-health` }),
    route("platform", "routes/platform.tsx", { id: `${id}-platform` }),
    route("ai-agents", "routes/ai-agents.tsx", { id: `${id}-ai-agents` }),
    route("connectors", "routes/connectors.tsx", { id: `${id}-connectors` }),
    route("migrate", "routes/migrate.tsx", { id: `${id}-migrate` }),
    route("sponsors", "routes/sponsors.tsx", { id: `${id}-sponsors` }),
    route("developers", "routes/developers.tsx", { id: `${id}-developers` }),
    route("changelog", "routes/changelog.tsx", { id: `${id}-changelog` }),
    route("brand-kit", "routes/brand-kit.tsx", { id: `${id}-brand-kit` }),

    route("*", "routes/404.tsx", { id: `${id}-404` }),
  ];
}

export default [
  route("llms-full.txt", "routes/metadata/full.tsx"),
  route(".well-known/agent-skills", "routes/metadata/skills.ts", { id: "skills-index" }),
  route(".well-known/agent-skills/index.json", "routes/metadata/skills.ts", { id: "skills-json" }),
  route(".well-known/agent-skills/:name/SKILL.md", "routes/metadata/skills.ts", { id: "skill-md" }),
  route("llms.txt", "routes/metadata/llmstxt.tsx"),
  route("sitemap.xml", "routes/metadata/sitemap.tsx"),

  ...markdownPaths.map(entry => route(entry, "routes/metadata/dotmd.tsx", { id: entry })),

  layout("routes/layout.tsx", { id: "layout-en" }, [
    route("error-test", "routes/error-test.tsx"),
    ...pageRoutes("en"),
  ]),
  ...LOCALES.filter((locale) => locale !== "en").map((locale) =>
    route(locale, "routes/layout.tsx", { id: `layout-${locale}` }, pageRoutes(locale)),
  ),

  ...prefix("api", [
    route("checksums/:channel/:version/checksum.txt", "routes/api-checksums.ts"),
    route("mirrorlist/:version.json", "routes/api-mirrorlist.tsx"),
    route(":version.json", "routes/api-versions.tsx"),
  ]),
] satisfies RouteConfig;
