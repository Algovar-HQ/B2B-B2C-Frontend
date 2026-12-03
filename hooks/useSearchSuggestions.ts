// coding-standard: maintained
"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { SearchSuggestion } from "@/types/searchSuggestion";

const TYPING_PAUSE_MS = 200;

async function fetchSuggestions(query: string, signal: AbortSignal): Promise<SearchSuggestion[]> {
  const response = await fetch(`/api/search-suggestions?${new URLSearchParams({ q: query })}`, {
    signal,
  });
  if (!response.ok) throw new Error("Search suggestions failed");
  return response.json();
}

/** Asks for suggestions once the user pauses typing, from two characters. */
export function useSearchSuggestions(text: string) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setQuery(text.trim()), TYPING_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [text]);

  return useQuery({
    queryKey: ["search-suggestions", query],
    queryFn: ({ signal }) => fetchSuggestions(query, signal),
    enabled: query.length >= 2,
    staleTime: 60_000,
    retry: false,
  });
}
