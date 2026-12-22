# [blazium.app](https://blazium.app)

The official website for Blazium Engine.

This repository is the source of truth for [https://blazium.app](https://blazium.app). News lists are loaded from the [articles RSS feed](https://cdn.blazium.app/articles/rss.xml).

## Public discovery

The English Markdown renderers supply individual pages and `/llms-full.txt`. Each translated page advertises its English copy. The article links resolve to the original Markdown on the Blazium CDN. To add a page, update the sitemap, `app/lib/markdownPaths.ts` and the renderer map in `app/routes/metadata/markdown.server.ts`.

To refresh the engine skill list, run `node scripts/skills-index.mjs ../blazium-skills` against a reviewed upstream commit. The digest covers each committed file. The corresponding URL redirects to that exact revision, so a later upstream edit cannot silently change a listed skill.

After a production build, run the server in production mode on `127.0.0.1:5401` and run `node tests/check-published.mjs --local --all`. The post-deployment workflow runs the same checks against the public host.
