const CHOICE = "blazium-page-health";

/** This site has no banner. A visitor turns the reports on at /data; until then nothing is collected. */
export function pageHealthAllowed() {
  try { return localStorage.getItem(CHOICE) === "granted"; } catch { return false; }
}

export function allowPageHealth(yes: boolean) {
  try {
    if (yes) localStorage.setItem(CHOICE, "granted");
    else localStorage.removeItem(CHOICE);
  } catch { /* The browser keeps nothing for this site, so the answer stays no. */ }
}
