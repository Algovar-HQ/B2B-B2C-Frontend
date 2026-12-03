// coding-standard: maintained
import Link from "next/link";
import { useId } from "react";
import { Input, Label, Select } from "@/components/ui";
import type { ProductDetail } from "@/types/product";
import AddToCartForm from "./AddToCartForm";
import PriceTiers from "./PriceTiers";

const fieldClassName = "flex flex-col gap-1.5";

/** Prices, options, quantity and the link to a quote request. */
export default function PurchasePanel({ product }: { product: ProductDetail }) {
  const quantityId = useId();
  const hintId = useId();

  return (
    <div className="flex flex-col gap-4 rounded-surface border border-border bg-surface p-4 shadow-surface lg:sticky lg:top-6">
      <PriceTiers
        tiers={product.tiers}
        currency={product.currency}
        unit={product.unit}
      />

      <AddToCartForm slug={product.slug} inStock={product.inStock}>
        {product.options.map((option) => (
          <Label key={option.name} className={fieldClassName}>
            {option.name}
            <Select name="option">
              {option.values.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </Select>
          </Label>
        ))}

        <div className={fieldClassName}>
          <Label htmlFor={quantityId}>Quantity ({product.unit}s)</Label>
          <Input
            id={quantityId}
            name="quantity"
            type="number"
            min={product.minOrder}
            step={product.orderIncrement}
            defaultValue={product.minOrder}
            aria-describedby={hintId}
          />
          <p id={hintId} className="text-xs text-muted-foreground">
            Minimum order {product.minOrder}
            {product.orderIncrement > 1 && `, in steps of ${product.orderIncrement}`}
          </p>
        </div>

        <p className="text-sm font-medium text-foreground">
          {product.inStock ? "In stock" : "Out of stock"}
        </p>
      </AddToCartForm>

      <Link
        href={`/rfq?product=${product.slug}`}
        className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        Request a quote
      </Link>
    </div>
  );
}
