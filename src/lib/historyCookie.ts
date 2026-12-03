// coding-standard: maintained
/** Written by the browser and read by the server, so it is the one cookie scripts can read. */
export const HISTORY_COOKIE = "viewed";

/** Slugs of viewed products, newest first, separated by commas. */
export const parseHistory = (value = "") => value.split(",").filter(Boolean);
