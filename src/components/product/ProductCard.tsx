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
  /** Trims secondary metadata for narrow carousels and dense grids. */
  compact?: boolean;
};

/**
 * Product tile: the whole card opens the product. On the picture, a button finds similar ones and one adds the
 * minimum order to the cart.
 */
export default function ProductCard({ product, supplier, compact = false }: ProductCardProps) {
  const supplierFacts = [product.supplierYears, product.country].filter(Boolean).join(" · ");

  return (
    <article className="group relative flex flex-col gap-2.5 rounded-control border border-border bg-surface p-2 shadow-surface">
      <div className="relative aspect-square overflow-hidden rounded-control bg-media">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
        />
        {product.category && (
          <Button asChild variant="picture" size="icon" className="absolute bottom-2 left-2 z-10">
            <Link href={similarHref(product.slug)} aria-label={`Similar to ${product.title}`}>
              <ScanSearch aria-hidden="true" className="size-5" />
            </Link>
          </Button>
        )}
        {product.inStock && (
          <AddToCartButton slug={product.slug} title={product.title} className="absolute right-2 bottom-2 z-10" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 px-0.5">
        <Title level={5} as="h3" className="line-clamp-2 min-h-10 leading-5 font-normal">
          <Link
            href={`/products/${product.slug}`}
            className="group-hover:underline after:absolute after:inset-0 after:rounded-control focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring"
          >
            {product.discountLabel && <SaleTag className="h-4.5 text-fine leading-none" />}
            {product.minOrder === 1 && (
              <Text className="mr-1 inline-flex h-4.5 items-center rounded-xs bg-surface-inverse px-1 align-top text-fine leading-none font-bold text-background">
                Buy 1
              </Text>
            )}
            {product.title}
          </Link>
        </Title>

        {compact ? (
          <>
            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <Text size="sm" strong className="font-mono tabular-nums">
                {product.price}
              </Text>
              {product.originalPrice && (
                <Text size="xs" tone="subtle" className="font-mono line-through tabular-nums">
                  {product.originalPrice}
                </Text>
              )}
            </div>
            <Paragraph size="xs" tone="muted" className="line-clamp-1">
              {product.moq}
            </Paragraph>
          </>
        ) : (
          <>
            {product.reorderRate ? (
              <Paragraph tone="muted" className="flex items-center gap-1 leading-4.5">
                <Check aria-hidden="true" className="size-3.5" />
                Reorder rate {product.reorderRate}
              </Paragraph>
            ) : (
              product.rating !== undefined && (
                <Paragraph tone="muted" className="flex items-center gap-1.5 leading-4.5">
                  <Rating value={product.rating} className="size-3.5" />
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </Paragraph>
              )
            )}

            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <Paragraph size="xl" className="leading-7.5 font-bold tracking-tight">{product.price}</Paragraph>
              {product.originalPrice && (
                <Text size="xs" tone="subtle" className="line-through">
                  {product.originalPrice}
                </Text>
              )}
              {product.discountLabel && (
                <Text strong className="text-xs text-accent-solid">
                  {product.discountLabel}
                </Text>
              )}
            </div>

            <Paragraph tone="muted" className="leading-4.5">
              {product.moq} {product.sold && <Text tone="subtle">{product.sold}</Text>}
            </Paragraph>

            <Paragraph strong={Boolean(product.freeShipping)} tone={product.freeShipping ? undefined : "muted"} className="flex items-center gap-1.5 leading-4.5">
              <Truck aria-hidden="true" className="size-4" />
              {product.freeShipping ? "Free shipping" : "Worldwide shipping"}
            </Paragraph>

            {product.inStock === false && (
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
          </>
        )}
      </div>
    </article>
  );
}
