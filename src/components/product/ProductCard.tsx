// coding-standard: maintained
import { Check, ScanSearch, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Rating, SaleTag } from "@/components/common";
import VerifiedMark from "@/components/supplier/VerifiedMark";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { similarHref } from "@/lib/searchHref";
import type { CatalogProduct, Product } from "@/types/product";
import AddToCartButton from "./AddToCartButton";

type ProductCardProps = {
  product: Product & Partial<Pick<CatalogProduct, "category" | "minOrder">>;
  /** Replaces the line with the supplier's check, years and country, such as one with its flag. */
  supplier?: ReactNode;
  /** Smaller picture buttons and trimmed details for narrow cards such as carousel items. */
  compact?: boolean;
};

/**
 * Product tile: the whole card opens the product. On the picture, a button finds similar ones and one adds the
 * minimum order to the cart.
 */
export default function ProductCard({ product, supplier, compact = false }: ProductCardProps) {
  const supplierFacts = [product.supplierYears, product.country].filter(Boolean).join(" · ");
  const titleTagClassName = `inline-flex items-center rounded-xs px-1.5 text-xs leading-none font-semibold align-middle ${compact ? "h-4.5" : "h-5"}`;

  return (
    <article className="group relative flex flex-col gap-2 rounded-control border border-border bg-surface p-2 shadow-surface">
      <div className="relative aspect-square overflow-hidden rounded-control bg-media">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
        />
        {compact && product.inStock === false && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-backdrop text-primary-foreground">
            <Text size="sm" strong>Out of stock</Text>
          </div>
        )}
        {compact && product.inStock !== false && (product.originalPrice || product.discountLabel) && (
          <div className="absolute top-1.5 right-1.5 z-10 flex max-w-full flex-col items-end rounded-xs bg-accent-solid px-1 py-0.5 text-primary-foreground shadow-surface">
            {product.originalPrice && <Text className="max-w-full text-fine leading-3 line-through break-words opacity-80">{product.originalPrice}</Text>}
            {product.discountLabel && <Text strong className="max-w-full text-fine leading-3 break-words">{product.discountLabel}</Text>}
          </div>
        )}
        {product.category && (
          <Button asChild variant="picture" size={compact ? "icon-xs" : "icon-sm"} className="absolute bottom-1.5 left-1.5 z-10">
            <Link href={similarHref(product.slug)} aria-label={`Similar to ${product.title}`}>
              <ScanSearch aria-hidden="true" className={compact ? "size-3.5" : "size-4"} />
            </Link>
          </Button>
        )}
        {product.inStock && (
          <AddToCartButton slug={product.slug} title={product.title} compact={compact} className="absolute right-1.5 bottom-1.5 z-10" />
        )}
      </div>

      <div className={`flex flex-1 flex-col px-0.5 ${compact ? "gap-1.5" : "gap-1"}`}>
        <Title level={5} as="h3" className={`line-clamp-2 font-normal ${compact ? "min-h-9 leading-4.5" : "min-h-10 leading-5"}`}>
          <Link
            href={`/products/${product.slug}`}
            className="group-hover:underline after:absolute after:inset-0 after:rounded-control focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring"
          >
            {!compact && product.discountLabel && <SaleTag className={titleTagClassName} />}
            {product.minOrder === 1 && (
              <Text className={`mr-1 ${titleTagClassName} bg-surface-inverse text-background`}>
                Buy 1
              </Text>
            )}
            {product.title}
          </Link>
        </Title>

        {compact ? (
          <>
            {product.reorderRate ? (
              <Paragraph size="xs" tone="muted" className="flex items-center gap-1 leading-4.5">
                <Check aria-hidden="true" className="size-3" />
                Reorder rate {product.reorderRate}
              </Paragraph>
            ) : (
              product.rating !== undefined && (
                <Paragraph size="xs" tone="muted" className="flex items-center gap-1.5 leading-4.5">
                  <Rating value={product.rating} className="size-3" />
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </Paragraph>
              )
            )}

            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <Paragraph size="sm" strong className="whitespace-nowrap leading-5 font-mono tabular-nums">
                {product.price}
              </Paragraph>
              {product.originalPrice && (
                <Text size="xs" tone="subtle" className="font-mono line-through tabular-nums">
                  {product.originalPrice}
                </Text>
              )}
            </div>

            <Paragraph size="xs" tone="muted" className="leading-4.5 whitespace-nowrap">
              {product.moq} {product.sold && <Text tone="subtle">{product.sold}</Text>}
            </Paragraph>
          </>
        ) : (
          <>
            {product.reorderRate ? (
              <Paragraph size="xs" tone="muted" className="flex items-center gap-1 leading-4.5">
                <Check aria-hidden="true" className="size-3.5" />
                Reorder rate {product.reorderRate}
              </Paragraph>
            ) : (
              product.rating !== undefined && (
                <Paragraph size="xs" tone="muted" className="flex items-center gap-1.5 leading-4.5">
                  <Rating value={product.rating} className="size-3.5" />
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </Paragraph>
              )
            )}

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <Paragraph size="base" strong className="leading-6">
                {product.price}
              </Paragraph>
              {(product.originalPrice || product.discountLabel) && (
                <Paragraph size="xs" className="flex items-center gap-1.5 leading-5">
                  {product.originalPrice && <Text tone="subtle" className="line-through">{product.originalPrice}</Text>}
                  {product.discountLabel && <Text strong className="text-accent-solid">{product.discountLabel}</Text>}
                </Paragraph>
              )}
            </div>

            <Paragraph tone="muted" className="leading-4.5">
              {product.moq} {product.sold && <Text tone="subtle">{product.sold}</Text>}
            </Paragraph>

            {product.freeShipping && (
              <Paragraph size="xs" tone="muted" className="flex items-center gap-1 leading-4.5">
                <Truck aria-hidden="true" className="size-3.5" />
                Free shipping
              </Paragraph>
            )}
          </>
        )}

        {!compact && product.inStock === false && (
          <Paragraph size="xs" tone="accent" strong>
            Out of stock
          </Paragraph>
        )}

        {(supplier || product.verified || supplierFacts) && (
          <Paragraph size="xs" tone="subtle" className="mt-auto flex flex-wrap items-center gap-x-1 pt-1 leading-4.5">
            {supplier ?? (
              <>
                {product.verified && <><VerifiedMark /> ·</>}
                {supplierFacts && <span>{supplierFacts}</span>}
              </>
            )}
          </Paragraph>
        )}
      </div>
    </article>
  );
}
