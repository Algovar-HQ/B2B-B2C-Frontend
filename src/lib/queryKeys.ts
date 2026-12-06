// coding-standard: maintained
/** Keys of the reads TanStack Query makes in the browser. */
export const queryKeys = {
  searchSuggestions: (query: string) => ["search-suggestions", query] as const,
  recommendations: ["recommendations"] as const,
};
