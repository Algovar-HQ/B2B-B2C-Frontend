// coding-standard: maintained
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

/** Responsive grid of product cards, without a heading. */
export default function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(var(--ds-layout-product-min-width),1fr))] gap-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
