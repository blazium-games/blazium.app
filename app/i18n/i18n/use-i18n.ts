import { useLocation } from "react-router";
import { LOCALE_META, localeFromPathname, localizePath, type Locale } from "./locale";
import { messages, type Messages } from "./messages";

export function useI18n(): {
  locale: Locale;
  m: Messages;
  intl: string;
  lp: (path: string) => string;
} {
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  return {
    locale,
    m: messages[locale],
    intl: LOCALE_META[locale].intl,
    lp: (path: string) => localizePath(path, locale),
  };
}
