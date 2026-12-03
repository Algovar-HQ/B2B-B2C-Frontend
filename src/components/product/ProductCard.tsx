// coding-standard: maintained
import Image from "next/image";
import { Badge, Paragraph, Text, TextLink, Title } from "@/components/ui";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col rounded-surface border border-border bg-surface p-3 shadow-surface">
      <div className="relative aspect-square overflow-hidden rounded-xs bg-media">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
        />
      </div>

      {product.badge && (
        <Paragraph size="xs" tone="accent" strong className="mt-2">
          {product.badge}
        </Paragraph>
      )}

      <Title level={5} as="h3" className="mt-2 line-clamp-2 font-normal">
        {product.title}
      </Title>

      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <Text size="sm" strong>
          {product.price}
        </Text>
        {product.originalPrice && (
          <Text size="xs" tone="subtle" className="line-through">
            {product.originalPrice}
          </Text>
        )}
        {product.discountLabel && (
          <Badge variant="accent">{product.discountLabel}</Badge>
        )}
      </div>

      <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        <span>{product.moq}</span>
        {product.sold && <span>{product.sold}</span>}
      </div>

      {product.inStock === false && (
        <Paragraph size="xs" tone="accent" strong className="mt-1">
          Out of stock
        </Paragraph>
      )}

      {product.supplier && (
        <Paragraph size="xs" tone="muted" className="mt-2 truncate">{product.supplier}</Paragraph>
      )}

      <div className="mt-2 flex flex-wrap gap-x-3 text-xs text-subtle">
        <span>{product.years}</span>
        <span>{product.country}</span>
      </div>

      <TextLink
        href={`/products/${product.slug}`}
        size="xs"
        aria-label={`View ${product.title}`}
        className="mt-3"
      >
        View product
      </TextLink>
    </article>
  );
}
