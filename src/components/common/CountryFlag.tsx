// coding-standard: maintained
import * as flags from "country-flag-icons/react/3x2";

/**
 * Flag of a country code, decorative. Render it on the server only, so the browser never loads the other flags.
 * `preserveAspectRatio="xMidYMid slice"` fills a square, such as a round flag.
 */
export default function CountryFlag({ code, ...props }: { code: string } & Parameters<typeof flags.US>[0]) {
  const Flag = flags[code as keyof typeof flags];
  return Flag && <Flag aria-hidden="true" {...props} />;
}
