// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Rating } from "@/components/common";
import AddToCartButton from "@/components/product/AddToCartButton";
import { Text, Title } from "@/components/ui";
import type { ResultProduct } from "@/types/product";

export type CompactProductCardProps = {
  product: ResultProduct;
};

/** Compact product tile for the two-row featured categories slider. */
export default function CompactProductCard({ product }: CompactProductCardProps) {
  return (
    <article className="group relative flex flex-col gap-2 rounded-control border border-border bg-surface p-2 shadow-surface">
      <div className="relative aspect-square overflow-hidden rounded-control bg-media">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
          className="object-cover"
        />
      </div>

      <Title level={5} as="h3" className="line-clamp-2 min-h-9 font-normal leading-4.5">
        <Link
          href={`/products/${product.slug}`}
          className="after:absolute after:inset-0 group-hover:underline focus-visible:outline-none"
        >
          {product.title}
        </Link>
      </Title>

      {product.rating ? (
        <div className="flex items-center gap-1">
          <Rating value={product.rating} />
          {product.reviewCount !== undefined && (
            <Text size="xs" tone="muted">
              ({product.reviewCount})
            </Text>
          )}
        </div>
      ) : (
        <Text size="xs" tone="muted">
          {product.moq}
        </Text>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-0.5">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
          <Text size="sm" strong className="font-mono tabular-nums">
            {product.price}
          </Text>
          {product.originalPrice && (
            <Text size="xs" tone="subtle" className="font-mono line-through tabular-nums">
              {product.originalPrice}
            </Text>
          )}
        </div>
        {product.inStock && (
          <AddToCartButton
            slug={product.slug}
            title={product.title}
            className="relative z-10 size-8 min-h-0 shrink-0"
          />
        )}
      </div>
    </article>
  );
}
