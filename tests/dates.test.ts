import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALE_META } from "../app/i18n/locale.ts";
import { publishedDate } from "../app/lib/publishedDate.ts";

test("a release stays on its published day across server and browser time zones", () => {
  const initial = process.env["TZ"];
  try {
    for (const zone of ["UTC", "America/Phoenix", "Asia/Tokyo"]) {
      process.env["TZ"] = zone;
      assert.equal(publishedDate("2025-04-01", "en-US", "medium"), "Apr 1, 2025");
      for (const { intl } of Object.values(LOCALE_META)) {
        assert.equal(publishedDate("2025-04-01", intl), publishedDate("2025-04-01T21:00:00Z", intl));
      }
    }
  } finally {
    if (initial === undefined) delete process.env["TZ"];
    else process.env["TZ"] = initial;
  }
});
