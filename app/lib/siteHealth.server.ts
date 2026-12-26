import { readFile } from "node:fs/promises";
import { stripLocale } from "../i18n/locale.ts";
import { ServerHealth } from "../serverHealth.ts";

export const siteHealth = new ServerHealth(
  process.env["SITE_HEALTH_API"] || "https://api.blazium.online/api/v1",
  process.env["SITE_HEALTH_KEY"] || "",
);
if (process.env["NODE_ENV"] === "production") siteHealth.sourceMaps = () => readFile("build/source-maps.json.gz");

/** `/de/news/:slug` -> `/news/:slug`: one name for a page in all languages. */
export const routeName = (pattern: string) => stripLocale("/" + pattern.replace(/^\/+|\/+$/g, ""));
