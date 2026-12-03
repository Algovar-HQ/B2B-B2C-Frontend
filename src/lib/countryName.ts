// coding-standard: maintained
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

/** "US" becomes "United States". Call it on the server: browsers can word names differently. */
export function countryName(code: string) {
  return regionNames.of(code) ?? code;
}
