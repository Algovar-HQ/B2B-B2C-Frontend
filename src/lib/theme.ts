// coding-standard: maintained
export const THEME_KEY = "b2b-b2c-theme";

/**
 * Inline script for the root layout. It runs before the first paint, so a dark page never flashes light.
 * Reading the storage throws when the browser blocks it: then the system setting decides.
 */
export const themeScript = `{
  let theme;
  try { theme = localStorage.getItem("${THEME_KEY}"); } catch {}
  const dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", dark);
}`;
