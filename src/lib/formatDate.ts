// coding-standard: maintained
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

/** "2026-11-27" becomes "Nov 27, 2026". */
export function formatDate(date: string) {
  return dateFormat.format(new Date(date));
}
