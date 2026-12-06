// coding-standard: maintained
import { ChevronRight, Info, Sparkles } from "lucide-react";
import Link from "next/link";
import { Badge, Paragraph, Text, Title } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { formatQuantity } from "@/lib/formatQuantity";
import { cn, sanitize } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";
import type { Review } from "@/types/review";
import CouponStrip from "./CouponStrip";
import OptionFields from "./OptionFields";
import PriceTiers from "./PriceTiers";
import SaleBanner from "./SaleBanner";
import SeeReviews from "./SeeReviews";

type ProductOverviewProps = {
  product: ProductDetail;
  reviews: Review[];
  attributes: { name: string; value: string }[];
  customization: string[];
};

const blockTitleClassName = "text-base leading-5.5 font-bold";

/**
 * Middle card of the product page in the order of the reference site: sale strip, title with stars and sales, prices with
 * the coupon, options and quantity, customization, key attributes, a short summary and a link to look deeper with AI Mode.
 */
export default function ProductOverview({ product, reviews, attributes, customization }: ProductOverviewProps) {
  const glance = [
    ...sanitize(product?.specifications, "array"),
    { name: "Package", value: `${product?.packaging?.size}, ${product?.packaging?.weight}` },
  ];

  return (
    <div className="min-w-0 overflow-hidden rounded-xl bg-surface shadow-card">
      {product?.discountLabel && <SaleBanner discountLabel={product?.discountLabel} />}
      <div className="divide-y divide-border px-4 pb-1 *:py-4">
        <div>
          <Title level={2} as="h1" className="text-lg leading-5.5 font-semibold">{product?.title}</Title>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {reviews.length > 0 ? (
              <SeeReviews average={averageRating(reviews)} count={reviews.length} />
            ) : (
              <Text>No reviews yet</Text>
            )}
            {product?.sold && (
              <>
                <span aria-hidden="true" className="h-3 w-px bg-border-strong" />
                <Text>{product?.sold}</Text>
              </>
            )}
            <Badge variant="outline">Sample data</Badge>
          </div>
        </div>

        <div>
          <PriceTiers product={product} />
          <Paragraph tone="subtle" className="mt-1 leading-5">
            Minimum order quantity: {formatQuantity(product?.minOrder, product?.unit)} · Prices in {product?.currency}
          </Paragraph>
          <div className="mt-4">
            <CouponStrip coupon={product?.coupon} currency={product?.currency} />
          </div>
        </div>

        <OptionFields product={product} />

        {customization.length > 0 && (
          <div>
            <Title level={3} className="text-base leading-6 font-semibold">Customization options ({customization.length})</Title>
            <ul className="mt-3 flex flex-col gap-2">
              {customization.map((option) => (
                <li key={option} className="flex justify-between gap-3 rounded-xl bg-surface-muted p-3 text-sm leading-4.5">
                  <Text strong>{option}</Text>
                  <Text className="text-offer-foreground">Ask the supplier</Text>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <Title level={3} className={blockTitleClassName}>Key attributes</Title>
          <dl className="mt-3 grid grid-cols-2 gap-y-4 rounded-xl bg-surface-muted p-3 sm:grid-cols-3">
            {attributes.slice(0, 6).map(({ name, value }, index) => (
              <div
                key={name}
                className={cn("flex min-w-0 flex-col gap-2 pr-3", index % 3 > 0 && "sm:border-l sm:border-border-strong sm:pl-3")}
              >
                <Text as="dt" className="text-sm leading-4.5">{name}</Text>
                <Text as="dd" className="line-clamp-3 text-base leading-5.5 font-semibold">{value}</Text>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <Title level={3} className={cn(blockTitleClassName, "flex items-center gap-1 font-semibold")}>
            At a glance <Info aria-hidden="true" className="size-4 text-subtle" />
          </Title>
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-3.5 text-sm leading-4.5">
            {glance.map((item) => (
              <li key={item?.name}>
                <Text strong>{item?.name}:</Text> {item?.value}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Paragraph className="flex items-center gap-1 leading-4.5 font-bold text-offer-foreground">
            <Sparkles aria-hidden="true" className="size-4 fill-current" />
            Look deeper into this product
          </Paragraph>
          <Link
            href={`/ai-mode?q=${encodeURIComponent(`Calculate the cost and margin of ${product?.title}`)}`}
            className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-surface-muted px-3 py-2 text-xs leading-4 font-semibold hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            Calculate the cost and margin
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
