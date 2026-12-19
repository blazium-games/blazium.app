import type { Locale } from "../locale";
import { en, type PageCopy } from "./en";
import { de } from "./de";
import { esEs } from "./es-es";
import { esMx } from "./es-mx";
import { fr } from "./fr";
import { ja } from "./ja";
import { ko } from "./ko";
import { pl } from "./pl";
import { ptBr } from "./pt-br";
import { ru } from "./ru";
import { tl } from "./tl";
import { uk } from "./uk";
import { vi } from "./vi";
import { zhCn } from "./zh-cn";
import { zhTw } from "./zh-tw";

const catalogs: Record<Locale, PageCopy> = {
  en,
  ja,
  "zh-cn": zhCn,
  ko,
  ru,
  uk,
  "es-mx": esMx,
  "es-es": esEs,
  "pt-br": ptBr,
  de,
  fr,
  pl,
  "zh-tw": zhTw,
  vi,
  tl,
};

export function pageCopy(locale: Locale): PageCopy {
  return catalogs[locale];
}

export type { PageCopy };
