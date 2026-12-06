// coding-standard: maintained
import { RevealOnScroll } from "@/components/common";
import CountryFlag from "@/components/common/CountryFlag";
import { ProductCard } from "@/components/product";
import { VerifiedMark } from "@/components/supplier";
import { Title } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import type { WorldwideProduct } from "@/types/worldwide";

/** Two rows at first, more while scrolling. */
const BATCH = 10;

/** Products on a gray band, five a row, each with the supplier's check, years and flag. */
export default function WorldwideFeed({ products, title }: { products?: WorldwideProduct[]; title?: string }) {
  return (
    <section aria-labelledby="feed-title" className="mt-10 bg-muted px-2 pt-2 pb-10 lg:mt-29 lg:px-10 lg:pt-7">
      <Title level={2} id="feed-title" className="sr-only">{title}</Title>
      <RevealOnScroll batch={BATCH} className="grid grid-cols-2 gap-2 *:*:border-0 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {sanitize(products, "array").map((product) => (
          <li key={product?.slug} className="flex min-w-0">
            <ProductCard
              product={product}
              supplier={
                <span className="flex flex-wrap items-center gap-x-1">
                  {product?.verified && (
                    <>
                      <VerifiedMark />· </>
                  )}
                  <span className="whitespace-nowrap">{product?.supplierYears} ·</span>
                  <span className="inline-flex items-center gap-1">
                    <CountryFlag code={product?.country} className="h-4 w-6" />
                    {product?.country}
                  </span>
                </span>
              }
            />
          </li>
        ))}
      </RevealOnScroll>
    </section>
  );
}
