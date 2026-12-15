// coding-standard: maintained
import Link from "next/link";
import { EmptyState } from "@/components/common";
import ProductCard from "@/components/product/ProductCard";
import { Button, Paragraph, Title } from "@/components/ui";
import { searchHref } from "@/lib/searchHref";
import { sanitize } from "@/lib/utils";
import type { HomepageData } from "@/types/homepage";
import type { ResultProduct } from "@/types/product";

type RecommendedFeedProps = { products?: ResultProduct[]; text?: HomepageData["feed"] };

/** Products on a gray band, the first page of the recommendations, then where to find more. */
export default function RecommendedFeed({ products, text }: RecommendedFeedProps) {
  const items = sanitize(products, "array");

  return (
    <section aria-labelledby="recommended-title" className="mt-7 bleed-muted pt-7 pb-10 px-7 rounded-xl">
      <Title level={2} id="recommended-title" className="sr-only">{text?.title}</Title>
      {items.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-3 *:border-0 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {items.map((product) => (
              <ProductCard key={product?.id} product={product} />
            ))}
          </div>
          {text && (
            <div className="mt-8 flex flex-col items-center gap-3 px-4 text-center">
              <Paragraph tone="muted">{text.end}</Paragraph>
              <Button asChild variant="outline">
                <Link href={searchHref({})}>{text.browse}</Link>
              </Button>
            </div>
          )}
        </>
      ) : (
        text && (
          <div className="px-4">
            <EmptyState text={text.empty} href={searchHref({})} linkLabel={text.browse} />
          </div>
        )
      )}
    </section>
  );
}
