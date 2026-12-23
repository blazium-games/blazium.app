import style from "css/404.module.css";
import { useLocation } from "react-router";
import { localeFromPathname } from "~/i18n/locale";
import { messages } from "~/i18n/messages";
import { pageReport } from "~/lib/pageReport";

export function PageReport({ status }: { status: number }) {
  const { pathname } = useLocation();
  const copy = messages[localeFromPathname(pathname)].notFound;
  return (
    <p className={style["report"]}>
      <a href={pageReport(pathname, status)} rel="noreferrer" referrerPolicy="no-referrer">
        {copy.issueLink}
      </a>
      <span>{copy.issueTail}</span>
    </p>
  );
}
