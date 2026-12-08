// coding-standard: maintained
"use client";

import { useEffect, useRef } from "react";
import { LoadingText } from "@/components/common";
import ProductCard from "@/components/product/ProductCard";
import { Button, Paragraph, Title } from "@/components/ui";
import { useRecommendations, type RecommendationPage } from "@/hooks/queries/use-recommendations";
import { sanitize } from "@/lib/utils";
import type { HomepageData } from "@/types/homepage";

/** How far below the window the next page starts loading. */
const PRELOAD_MARGIN = "600px";

type RecommendedFeedProps = { firstPage: RecommendationPage; text: HomepageData["feed"] };

/** Products on a gray band that load page by page while scrolling, down to a line that says the list ends. */
export default function RecommendedFeed({ firstPage, text }: RecommendedFeedProps) {
  const { data, hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = useRecommendations(firstPage);
  const end = useRef<HTMLDivElement>(null);
  const products = sanitize(data?.pages, "array").flatMap((page) => sanitize(page?.products, "array"));

  useEffect(() => {
    const marker = end.current;
    if (!marker || !hasNextPage || isFetchingNextPage || isFetchNextPageError) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) fetchNextPage();
      },
      { rootMargin: PRELOAD_MARGIN },
    );
    observer.observe(marker);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  return (
    <section aria-labelledby="recommended-title" className="mt-7 bg-muted pt-7 pb-10">
      <Title level={2} id="recommended-title" className="sr-only">{text.title}</Title>
      <div className="grid grid-cols-2 gap-2 *:border-0 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div ref={end} className="mt-8 flex flex-col items-center gap-2 text-center">
        {isFetchNextPageError ? (
          <>
            <Paragraph tone="muted" role="alert">{text.error}</Paragraph>
            <Button variant="outline" size="sm" onClick={() => fetchNextPage()}>{text.retry}</Button>
          </>
        ) : hasNextPage ? (
          <LoadingText>{text.loading}</LoadingText>
        ) : (
          <Paragraph tone="subtle" className="text-base leading-5">{text.end}</Paragraph>
        )}
      </div>
    </section>
  );
}
