// coding-standard: maintained
import Link from "next/link";
import type { ProductDetail } from "@/types/product";
import AddToCartForm from "./AddToCartForm";

/** Options, quantity, shipping note and the link to a quote request. */
export default function PurchasePanel({ product }: { product: ProductDetail }) {
  return (
    <div className="flex flex-col gap-4 rounded-surface border border-border bg-surface p-4 shadow-surface lg:sticky lg:top-(--layout-header-height)">
      <p className="text-sm font-medium text-foreground">
        {product.inStock ? "In stock" : "Out of stock"}
      </p>

      <AddToCartForm
        slug={product.slug}
        inStock={product.inStock}
        options={product.options}
        unit={product.unit}
        minOrder={product.minOrder}
        orderIncrement={product.orderIncrement}
      />

      <Link
        href={`/rfq?product=${product.slug}`}
        className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        Request a quote
      </Link>
      <p className="border-t border-border pt-4 text-xs text-muted-foreground">
        Shipping, tax and delivery date are not available yet.
      </p>
    </div>
  );
}
