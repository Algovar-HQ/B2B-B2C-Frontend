// coding-standard: maintained
import { Clock, Flame, Zap } from "lucide-react";
import { Paragraph, Text, Title } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import type { FlashSaleData } from "@/services/homepage";
import Countdown from "./Countdown";
import FlashSaleCard from "./FlashSaleCard";
import FlashSaleProduct from "./FlashSaleProduct";

const PRODUCTS_PER_PAGE = 5;

/** Deals with the time and stock left in a wide card, then a column of products for each category. */
export default function FlashSale({ flashSale }: { flashSale?: FlashSaleData }) {
  const deals = sanitize(flashSale?.deals, "array");
  if (deals.length === 0) return null;

  return (
    <section
      aria-labelledby="flash-sale-title"
      className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_repeat(3,minmax(0,4fr))]"
    >
      <Title level={2} id="flash-sale-title" className="sr-only">{flashSale?.title}</Title>
      <FlashSaleCard
        autoPlay
        title={
          <>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Zap aria-hidden="true" className="size-4 fill-current" />
            </span>
            <span>Best <span className="text-primary-text">Deals</span></span>
          </>
        }
      >
        {deals.map(({ product, sold, total }) => (
          <div key={product?.slug} className="flex h-full flex-col gap-4">
            <FlashSaleProduct large product={product} />
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-primary-subtle p-3">
              <Paragraph className="flex items-center gap-2 font-medium text-primary-text">
                <Clock aria-hidden="true" className="size-4" />
                Ends in
              </Paragraph>
              <Countdown />
            </div>
            <div className="mt-auto">
              <Paragraph size="xs" tone="muted" className="flex items-center justify-between gap-3">
                <Text className="flex items-center gap-1 font-medium text-primary-text">
                  <Flame aria-hidden="true" className="size-4 fill-current" />
                  Only {total - sold} left
                </Text>
                <span>Sold: <Text strong className="text-foreground">{sold}/{total}</Text></span>
              </Paragraph>
              <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-primary-subtle">
                <div
                  className="h-full rounded-full bg-(image:--surface-search-button)"
                  style={{ width: `${(sold / total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </FlashSaleCard>

      {sanitize(flashSale?.columns, "array").map(({ category, products }) => (
        <FlashSaleCard key={category} title={category}>
          {Array.from({ length: Math.ceil(products.length / PRODUCTS_PER_PAGE) }, (_, page) => (
            <ul key={page} className="flex flex-col gap-4">
              {products.slice(page * PRODUCTS_PER_PAGE, (page + 1) * PRODUCTS_PER_PAGE).map((product) => (
                <li key={product?.slug}>
                  <FlashSaleProduct product={product} />
                </li>
              ))}
            </ul>
          ))}
        </FlashSaleCard>
      ))}
    </section>
  );
}
