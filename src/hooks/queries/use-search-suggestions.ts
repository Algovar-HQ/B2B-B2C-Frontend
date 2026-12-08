// coding-standard: maintained
"use client";

import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "@/hooks/use-debounce";
import { queryKeys } from "@/lib/queryKeys";
import type { SearchSuggestion } from "@/types/searchSuggestion";

async function fetchSuggestions(query: string, signal: AbortSignal): Promise<SearchSuggestion[]> {
  const response = await fetch(`/api/search-suggestions?${new URLSearchParams({ q: query })}`, {
    signal,
  });
  if (!response.ok) throw new Error("Search suggestions failed");
  return response.json();
}

/** Asks for suggestions once the user pauses typing, from the first character, as the reference site does. */
export function useSearchSuggestions(text: string) {
  const query = useDebounce(text.trim());

  return useQuery({
    queryKey: queryKeys.searchSuggestions(query),
    queryFn: ({ signal }) => fetchSuggestions(query, signal),
    enabled: query.length > 0,
    retry: false,
  });
}
