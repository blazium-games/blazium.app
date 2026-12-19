import { useLocation } from "react-router";
import { LOCALE_META, localeFromPathname, localizePath, type Locale } from "./locale";
import { messages, type Messages } from "./messages";
import { pageCopy, type PageCopy } from "./pages";

export function useI18n(): {
  locale: Locale;
  m: Messages;
  p: PageCopy;
  intl: string;
  lp: (path: string) => string;
} {
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  return {
    locale,
    m: messages[locale],
    p: pageCopy(locale),
    intl: LOCALE_META[locale].intl,
    lp: (path: string) => localizePath(path, locale),
  };
}
