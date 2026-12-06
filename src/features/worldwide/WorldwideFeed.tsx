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
    <section aria-labelledby="feed-title" className="mt-29 bg-muted pt-7 pb-10 lg:px-10">
      <Title level={2} id="feed-title" className="sr-only">{title}</Title>
      <RevealOnScroll batch={BATCH} className="grid grid-cols-2 gap-2 *:*:border-0 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {sanitize(products, "array").map((product) => (
          <li key={product?.slug} className="flex">
            <ProductCard
              product={product}
              supplier={
                <span className="flex items-center gap-1">
                  {product?.verified && (
                    <>
                      <VerifiedMark />· </>
                  )}
                  {product?.supplierYears} ·
                  <CountryFlag code={product?.country} className="h-4 w-6" />
                  {product?.country}
                </span>
              }
            />
          </li>
        ))}
      </RevealOnScroll>
    </section>
  );
}
