# [blazium.app](https://blazium.app)

The official website for Blazium Engine.

This repository is the source of truth for [https://blazium.app](https://blazium.app). News lists are loaded from the [articles RSS feed](https://cdn.blazium.app/articles/rss.xml).

## Public discovery

The English Markdown renderers supply individual pages and `/llms-full.txt`. Each translated page advertises its English copy. The article links resolve to the original Markdown on the Blazium CDN. To add a page, update the sitemap, `app/lib/markdownPaths.ts` and the renderer map in `app/routes/metadata/markdown.server.ts`.

To refresh the engine skill list, run `node scripts/skills-index.mjs ../blazium-skills` against a reviewed upstream commit. The digest covers each committed file. The corresponding URL redirects to that exact revision, so a later upstream edit cannot silently change a listed skill.

After a production build, run the server in production mode on `127.0.0.1:5401` and run `node tests/check-published.mjs --local --all`. The post-deployment workflow runs the same checks against the public host.

## Page errors and page speed

Both are off until they are set:

- `VITE_PAGE_HEALTH_URL`, at build time: the games_service base URL, `https://api.blazium.online/api/v1`. `/data` then offers visitors a switch, and pages of visitors who turned it on report their errors and speed.
- `SITE_HEALTH_KEY`, on the server: a games_service server key of the "blazium.app website" app with the reports permission. The server then sends its response times and failures by route once a minute. `SITE_HEALTH_API` changes the address.

`app/pageHealth.ts` and `app/serverHealth.ts` are also in games_nginx. Change both copies.

## 2026 Year in Review

The [articles repository](https://github.com/blazium-games/articles) owns the Markdown, date, links and images for `/news/2026-year-in-review`. The website replaces the paragraph starting with the Beacon Run browser link with a first-party player. Hub gets ordinary HTTPS links via the same article’s BBCode. Keep the player link and the two ZIP links together on one line in that paragraph.

The Web export and downloads are served from `public/beacon-run`. To update them after building the offline edition, run this from the website repository with paths to the export directory, the offline build and the article folder.

```sh
node scripts/stage-beacon-run.mjs <exports-root> <offline-folder> <article-folder>
```

Deploy the static game and downloads before the article is added to the live feed. Rebuild the site with the updated feed for prerendered pages. Verify that the game starts when scrolled into view, offers manual playback with reduced motion, and that both downloads work in Hub and the browser.
