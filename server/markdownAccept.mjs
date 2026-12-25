/**
 * The Markdown copy of a page, or "" when it has none. All languages share the English
 * copy. `routes` are the routes of the build: each copy is one, and so is each language.
 */
export function markdownFile(pathname, routes) {
  let page = pathname.replace(/^\/+|\/+$/g, "");
  const [language] = page.split("/", 1);
  if (language && routes[`layout-${language}`]) page = page.slice(language.length + 1);
  if (/^news\/[a-z0-9-]+$/i.test(page)) return `${page}.md`;
  const file = `${page || "index"}.md`;
  return Object.hasOwn(routes, file) ? file : "";
}

/** Browsers never name text/markdown, so they and everything else keep getting HTML. */
export function wantsMarkdown(req, res) {
  res.vary("Accept");
  return req.accepts(["text/html", "text/markdown"]) === "text/markdown";
}
