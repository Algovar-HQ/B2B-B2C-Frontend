// coding-standard: maintained
import Link from "next/link";
import type { Product } from "@/types/product";
import ProductList from "./ProductList";

type ProductGridProps = {
  id: string;
  title: string;
  description: string;
  products: Product[];
  /** Target of "View all". */
  href?: string;
};

export default function ProductGrid({
  id,
  title,
  description,
  products,
  href = "/search",
}: ProductGridProps) {
  return (
    <section id={id} className="scroll-mt-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <Link
          href={href}
          aria-label={`View all: ${title}`}
          className="text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          View all
        </Link>
      </div>

      <ProductList products={products} />
    </section>
  );
}
