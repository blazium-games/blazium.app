import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import { envOnlyMacros } from "vite-env-only";

const pagesBase = process.env["GITHUB_PAGES"] === "true" ? "/blazium.app/" : "/";

export default defineConfig(() => {
  return {
    base: pagesBase,
    build: {
      // Taken out of the build again by scripts/source-maps.mjs. Nothing serves them.
      sourcemap: "hidden" as const,
    },
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
      reactRouter(),
      envOnlyMacros(),
    ],
  }
});
