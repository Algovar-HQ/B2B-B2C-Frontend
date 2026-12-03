// coding-standard: maintained
/**
 * Public environment values, safe in the browser. Write each key out in full:
 * Next.js replaces the literal text `process.env.NEXT_PUBLIC_*` at build time.
 */
export const envMode = process.env.NEXT_PUBLIC_ENV_MODE as
  | "development"
  | "rc"
  | "production";
