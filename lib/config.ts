// coding-standard: maintained
/**
 * The only file that reads environment variables. Write each key out in full:
 * Next.js replaces the literal text `process.env.NEXT_PUBLIC_*` at build time.
 */
export const envMode = process.env.NEXT_PUBLIC_ENV_MODE as
  | "development"
  | "rc"
  | "production";

export const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "");
