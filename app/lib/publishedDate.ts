// Feed dates without a time represent a UTC calendar day. Use the same
// time zone in server HTML and in the browser during hydration.
export function publishedDate(value: string, locale: string, style: "long" | "medium" = "long") {
  return new Date(value).toLocaleDateString(locale, { timeZone: "UTC", dateStyle: style });
}
