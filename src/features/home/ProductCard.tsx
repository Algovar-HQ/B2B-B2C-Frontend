import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="flex flex-col p-3">
      <div className="relative aspect-square overflow-hidden rounded-xs bg-surface-muted">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
        />
      </div>

      {product.badge && (
        <div className="mt-2.5">
          <Badge variant="outline">{product.badge}</Badge>
        </div>
      )}

      <h3 className="mt-2 line-clamp-2 text-sm leading-normal text-foreground">
        {product.title}
      </h3>

      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
          {product.price}
        </span>
        {product.originalPrice && (
          <span className="font-mono text-xs tabular-nums text-subtle line-through">
            {product.originalPrice}
          </span>
        )}
        {product.discountLabel && (
          <Badge variant="accent">{product.discountLabel}</Badge>
        )}
      </div>

      <div className="mt-1.5 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
        <span>{product.moq}</span>
        {product.sold && <span>{product.sold}</span>}
      </div>

      <div className="mt-1.5 flex flex-wrap gap-x-3 text-xs text-subtle">
        <span>{product.years}</span>
        <span>{product.country}</span>
      </div>

      <Link
        href="#featured"
        aria-label={`View ${product.title}`}
        className="mt-auto inline-flex min-h-9 items-center pt-2 text-xs font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        View product
      </Link>
    </Card>
  );
}
