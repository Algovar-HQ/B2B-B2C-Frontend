// coding-standard: maintained
import "server-only";

/** Server-only environment values, read when the server starts. */
export const apiBaseUrl = (process.env.API_BASE_URL ?? "").replace(/\/+$/, "");
