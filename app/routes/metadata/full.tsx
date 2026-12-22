import { markdownPaths } from "~/lib/markdownPaths";
import { SITE_ORIGIN } from "~/lib/siteUrl";
import { pages } from "./markdown.server";

export async function loader() {
  // Serialize page loads. The editor and changelog share the build catalog cache.
  const sections = ["# Blazium Engine\n\nEnglish pages and the news index. See " + SITE_ORIGIN + "/llms.txt for the short guide."];
  for (const name of markdownPaths) {
    const body = await pages[name]?.();
    if (!body?.trim()) throw new Error("No Markdown for " + name);
    const path = name === "index.md" ? "/" : "/" + name.slice(0, -3);
    const copy = body
      .replace(/^> For an index of all blazium\.app content,.*\n+/, "")
      .replace(/\]\(\/(?!\/)/g, "](" + SITE_ORIGIN + "/");
    sections.push("[Original page](" + SITE_ORIGIN + path + ")\n\n" + copy.trim());
  }
  return new Response(sections.join("\n\n---\n\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
