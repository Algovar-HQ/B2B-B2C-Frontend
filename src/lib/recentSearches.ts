// coding-standard: maintained
const KEY = "recent-searches";
const MAX = 5;

/** Searches of this browser, newest first. Empty when the browser blocks storage. */
export function readRecentSearches(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function saveRecentSearch(query: string) {
  const text = query.trim();
  if (!text) return;
  const next = [text, ...readRecentSearches().filter((item) => item.toLowerCase() !== text.toLowerCase())];
  try {
    localStorage.setItem(KEY, JSON.stringify(next.slice(0, MAX)));
  } catch {
    // The browser blocks storage: nothing is remembered.
  }
}

export function clearRecentSearches() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // The browser blocks storage: there is nothing to clear.
  }
}
