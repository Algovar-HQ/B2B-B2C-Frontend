// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Rating } from "@/components/common";
import { Paragraph, Text } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

type FlashSaleProductProps = {
  product?: Product;
  /** Wide picture with the discount above the text, for a deal; a small picture beside it otherwise. */
  large?: boolean;
};

/** Product of the flash sale: all of it opens the product. */
export default function FlashSaleProduct({ product, large }: FlashSaleProductProps) {
  return (
    <article className={cn("group relative flex", large ? "flex-col gap-4" : "items-center gap-3.5")}>
      <div className={cn("relative shrink-0 overflow-hidden rounded-xl bg-media", large ? "h-62.5" : "size-18 sm:size-20")}>
        <Image
          src={product?.image ?? ""}
          alt={product?.imageAlt ?? ""}
          fill
          sizes={large ? "(max-width: 768px) 100vw, 480px" : "80px"}
          className="object-cover"
        />
        {large && product?.discountLabel && (
          <Text size="xs" className="absolute top-3 left-3 rounded-full bg-accent-solid px-2.5 py-0.5 font-bold text-primary-foreground">
            {product.discountLabel}
          </Text>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <Link
          href={`/products/${product?.slug}`}
          className={cn(
            "line-clamp-2 font-medium group-hover:underline after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring",
            large ? "text-base" : "text-sm leading-5",
          )}
        >
          {product?.title}
        </Link>
        {product?.rating !== undefined && (
          <Paragraph size="xs" tone="muted" className="flex items-center gap-1.5 whitespace-nowrap">
            <Rating value={product.rating} className="size-3" />
            {product.reviewCount} {product.reviewCount === 1 ? "review" : "reviews"}
          </Paragraph>
        )}
        <Paragraph className="flex flex-wrap items-baseline gap-x-1.5">
          <Text className={cn("font-semibold", large && "text-2xl", product?.discountLabel && "text-accent-solid")}>
            {product?.price}
          </Text>
          {product?.originalPrice && <Text size={large ? "sm" : "xs"} tone="subtle" className="line-through">{product.originalPrice}</Text>}
        </Paragraph>
      </div>
    </article>
  );
}
