import { startPageHealth, type PageHealth } from "../pageHealth.ts";
import { pageHealthAllowed } from "./pageHealthChoice.ts";
import { publicPageName } from "./pageReport.ts";

// This site's app in games_service (site_apps.go). It is public, like a game's.
const APP = "7963dac7-54a7-4254-8d76-790bef5b30ea";
const pageName = (url: URL) => url.search ? "" : publicPageName(url.pathname);

/** A visitor who agrees is measured from the next page load. */
export function startSiteHealth(api: string): PageHealth | undefined {
  return startPageHealth({
    api, app: APP,
    page: () => pageHealthAllowed() && window.top === window ? pageName(new URL(location.href)) : "",
    requestName: path => pageName(new URL(path, location.origin)),
  });
}
