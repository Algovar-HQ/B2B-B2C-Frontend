// coding-standard: maintained
import { Button, Input, Label, Select } from "@/components/ui";
import type { ProductDetail } from "@/types/product";
import PriceTiers from "./PriceTiers";

const fieldClassName = "flex flex-col gap-1.5";

/** Prices, options and quantity. The actions stay disabled until cart and RFQ exist. */
export default function PurchasePanel({ product }: { product: ProductDetail }) {
  return (
    <form className="flex flex-col gap-4 rounded-surface border border-border bg-surface p-4 shadow-surface lg:sticky lg:top-6">
      <PriceTiers
        tiers={product.tiers}
        currency={product.currency}
        unit={product.unit}
      />

      {product.options.map((option) => (
        <Label key={option.name} className={fieldClassName}>
          {option.name}
          <Select name={option.name}>
            {option.values.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </Select>
        </Label>
      ))}

      <div className={fieldClassName}>
        <Label htmlFor="quantity">Quantity ({product.unit}s)</Label>
        <Input
          id="quantity"
          name="quantity"
          type="number"
          min={product.minOrder}
          step={product.orderIncrement}
          defaultValue={product.minOrder}
          aria-describedby="quantity-hint"
        />
        <p id="quantity-hint" className="text-xs text-muted-foreground">
          Minimum order {product.minOrder}
          {product.orderIncrement > 1 && `, in steps of ${product.orderIncrement}`}
        </p>
      </div>

      <p className="text-sm font-medium text-foreground">
        {product.inStock ? "In stock" : "Out of stock"}
      </p>

      <div className="sticky bottom-0 flex flex-col gap-2 bg-surface py-2">
        <Button type="submit" disabled>
          {product.inStock ? "Add to cart" : "Out of stock"}
        </Button>
        <span
          role="link"
          aria-disabled="true"
          className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-muted-foreground"
        >
          Request a quote
        </span>
        <p className="text-xs text-muted-foreground">
          Ordering and quote requests are not available yet.
        </p>
      </div>
    </form>
  );
}
