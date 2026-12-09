// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { ImageSearchResults, SearchSkeleton } from "@/features/search";

export const metadata: Metadata = { title: "Image Search", robots: { index: false } };

export default function ImageSearchPage({ searchParams }: PageProps<"/image-search">) {
  return (
    <Suspense fallback={<SearchSkeleton />}>
      <ImageSearchResults searchParams={searchParams} />
    </Suspense>
  );
}
