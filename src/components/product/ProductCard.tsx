// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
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
        <p className="mt-2 text-xs font-medium text-accent-foreground">
          {product.badge}
        </p>
      )}

      <h3 className="mt-2 line-clamp-2 text-sm leading-normal text-foreground">
        {product.title}
      </h3>

      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-sm font-semibold text-foreground">
          {product.price}
        </span>
        {product.originalPrice && (
          <span className="text-xs text-subtle line-through">
            {product.originalPrice}
          </span>
        )}
        {product.discountLabel && (
          <span className="rounded-xs bg-accent px-1.5 py-0.5 text-xs font-medium text-accent-foreground">
            {product.discountLabel}
          </span>
        )}
      </div>

      <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        <span>{product.moq}</span>
        {product.sold && <span>{product.sold}</span>}
      </div>

      {product.inStock === false && (
        <p className="mt-1 text-xs font-medium text-accent-foreground">
          Out of stock
        </p>
      )}

      {product.supplier && (
        <p className="mt-2 truncate text-xs text-muted-foreground">{product.supplier}</p>
      )}

      <div className="mt-2 flex flex-wrap gap-x-3 text-xs text-subtle">
        <span>{product.years}</span>
        <span>{product.country}</span>
      </div>

      <Link
        href={`/products/${product.slug}`}
        aria-label={`View ${product.title}`}
        className="mt-3 text-xs font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        View product
      </Link>
    </article>
  );
}
