// coding-standard: maintained
import { Input, Label, Select } from "@/components/ui";
import type { ProductDetail } from "@/types/product";
import AddToCartForm from "./AddToCartForm";
import PriceTiers from "./PriceTiers";

const fieldClassName = "flex flex-col gap-1.5";

/** Prices, options and quantity. The quote request stays disabled until RFQ exists. */
export default function PurchasePanel({ product }: { product: ProductDetail }) {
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
      </AddToCartForm>

      <div className="text-center">
        <span
          role="link"
          aria-disabled="true"
          className="text-sm font-medium text-muted-foreground"
        >
          Request a quote
        </span>
        <p className="mt-1 text-xs text-muted-foreground">
          Quote requests are not available yet.
        </p>
      </div>
    </div>
  );
}
