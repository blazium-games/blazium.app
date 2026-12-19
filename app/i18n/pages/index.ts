import type { Locale } from "../locale";
import { en, type PageCopy } from "./en";

// Filled in per language; see the other files in this folder.
const catalogs: Partial<Record<Locale, PageCopy>> = { en };

export function pageCopy(locale: Locale): PageCopy {
  return catalogs[locale] ?? en;
}

export type { PageCopy };
