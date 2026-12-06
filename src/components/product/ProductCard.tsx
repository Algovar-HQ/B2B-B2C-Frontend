// coding-standard: maintained
import { ScanSearch } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Paragraph, Text, Title } from "@/components/ui";
import { searchHref } from "@/lib/searchHref";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product & { category?: string };
  /** Replaces the line with the supplier's years and country, such as one with its flag. */
  supplier?: ReactNode;
};

/** Product tile: the whole card opens the product, the round button on the picture finds similar ones. */
export default function ProductCard({ product, supplier }: ProductCardProps) {
  const supplierFacts = [product.supplierYears, product.country].filter(Boolean).join(" · ");

  return (
    <article className="relative flex flex-col rounded-xl border border-border bg-surface p-3">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-media">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
        />
        {product.category && (
          <Link
            href={searchHref({ category: product.category })}
            aria-label={`Similar to ${product.title}`}
            className="absolute bottom-3 left-3 z-10 flex size-9 items-center justify-center rounded-full bg-surface text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            <ScanSearch aria-hidden="true" className="size-5" />
          </Link>
        )}
      </div>

      <Title level={5} as="h3" className="mt-2 line-clamp-3 h-13.5 leading-4.5 font-normal">
        <Link
          href={`/products/${product.slug}`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring"
        >
          {product.title}
        </Link>
      </Title>

      <Paragraph size="xl" className="mt-2 leading-6.5 font-bold">{product.price}</Paragraph>

      {(product.originalPrice || product.discountLabel) && (
        <Paragraph className="leading-4.5">
          {product.originalPrice && <Text tone="subtle" className="line-through">{product.originalPrice}</Text>}{" "}
          {product.discountLabel && <Text strong className="text-accent-solid">{product.discountLabel}</Text>}
        </Paragraph>
      )}

      <Paragraph className="leading-4.5">
        {product.moq} {product.sold && <Text tone="subtle">{product.sold}</Text>}
      </Paragraph>

      {product.inStock === false && (
        <Paragraph size="xs" tone="accent" strong className="mt-1">
          Out of stock
        </Paragraph>
      )}

      {(supplier || supplierFacts) && (
        <Paragraph size="xs" tone="subtle" className="mt-0.5 leading-4">{supplier ?? supplierFacts}</Paragraph>
      )}
    </article>
  );
}
