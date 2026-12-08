// coding-standard: maintained
"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import type { searchProducts } from "@/services/products";

export type RecommendationPage = Awaited<ReturnType<typeof searchProducts>>;

async function fetchRecommendations(page: number, signal: AbortSignal): Promise<RecommendationPage> {
  const response = await fetch(`/api/recommendations?${new URLSearchParams({ page: String(page) })}`, { signal });
  if (!response.ok) throw new Error("Recommendations failed");
  return response.json();
}

/** Products of the home feed, a page at a time, after the first page the server rendered. */
export function useRecommendations(firstPage: RecommendationPage) {
  return useInfiniteQuery({
    queryKey: queryKeys.recommendations,
    queryFn: ({ pageParam, signal }) => fetchRecommendations(pageParam, signal),
    initialPageParam: 1,
    initialData: { pages: [firstPage], pageParams: [1] },
    getNextPageParam: (lastPage) => (lastPage.page < lastPage.pageCount ? lastPage.page + 1 : undefined),
  });
}
