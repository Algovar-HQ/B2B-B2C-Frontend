// coding-standard: maintained
import ProductCard from "@/components/product/ProductCard";
import { Title } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import type { HomepageData } from "@/types/homepage";
import type { ResultProduct } from "@/types/product";

type RecommendedFeedProps = { products?: ResultProduct[]; text?: HomepageData["feed"] };

/** Products on a gray band, the first page of the recommendations. */
export default function RecommendedFeed({ products, text }: RecommendedFeedProps) {
  return (
    <section aria-labelledby="recommended-title" className="mt-7 bg-muted pt-7 pb-10 px-7 rounded-xl">
      <Title level={2} id="recommended-title" className="sr-only">{text?.title}</Title>
      <div className="grid grid-cols-2 gap-2 *:border-0 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {sanitize(products, "array").map((product) => (
          <ProductCard key={product?.id} product={product} />
        ))}
      </div>
    </section>
  );
}
