import { useI18n } from "~/i18n/use-i18n";

export function Timestamp({ timestamp }: { timestamp: string }) {
  const { intl } = useI18n();
  const date = new Date(timestamp);
  return (
    <time dateTime={timestamp} title={date.toUTCString()}>{
      date.toLocaleDateString(
        intl,
        {
          day: "numeric",
          month: "short",
          year: "numeric",
        },
      )
    }</time>
  );
}
