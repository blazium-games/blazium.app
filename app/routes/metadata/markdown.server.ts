import { markdown as data_md } from "../data";
import { markdown as news_md } from "../news";
import { markdown as features_md } from "../features";
import { markdown as game_health_md } from "../game-health";
import { markdown as platform_md } from "../platform";
import { markdown as ai_agents_md } from "../ai-agents";
import { markdown as connectors_md } from "../connectors";
import { markdown as migrate_md } from "../migrate";
import { markdown as sponsors_md } from "../sponsors";
import { markdown as brandkid_md } from "../brand-kit";
import { markdown as hub_md } from "../download-hub";
import { markdown as cli_md } from "../download-cli";
import { markdown as toolchain_md } from "../download-toolchain";
import { markdown as crash_md } from "../download-crash-reporter";
import { markdown as editor_md } from "../download-editor";
import { markdown as developers_md } from "../developers";
import { markdown as changelog_md } from "../changelog";
import { markdown as download_md } from "../download";
import { markdown as home_md } from "../home";

import type { markdownPaths } from "~/lib/markdownPaths";

export const pages = {
  "index.md": home_md,
  "download.md": download_md,
  "news.md": news_md,
  "data.md": data_md,
  "features.md": features_md,
  "game-health.md": game_health_md,
  "platform.md": platform_md,
  "ai-agents.md": ai_agents_md,
  "connectors.md": connectors_md,
  "migrate.md": migrate_md,
  "sponsors.md": sponsors_md,
  "brand-kit.md": brandkid_md,
  "developers.md": developers_md,
  "download/hub.md": hub_md,
  "download/cli.md": cli_md,
  "download/toolchain.md": toolchain_md,
  "download/crash-reporter.md": crash_md,
  "download/editor.md": editor_md,
  "changelog.md": changelog_md,
} satisfies Record<typeof markdownPaths[number], (() => Promise<string>) | undefined>;
