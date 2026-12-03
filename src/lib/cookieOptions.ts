// coding-standard: maintained
const DAY_IN_SECONDS = 60 * 60 * 24;

/** Options of our own cookies: not readable by scripts in the browser. */
export function cookieOptions(days: number) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: days * DAY_IN_SECONDS,
  } as const;
}
