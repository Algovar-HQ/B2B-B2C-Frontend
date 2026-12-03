// coding-standard: maintained
"use client";

import { useWatch } from "react-hook-form";
import { formatMoney } from "@/lib/formatMoney";
import { resolvePrice } from "@/lib/resolvePrice";
import { cn } from "@/lib/utils";
import type { AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";

/** Unit price for each quantity range, side by side. The range of the chosen quantity stands out. */
export default function PriceTiers({ product }: { product: ProductDetail }) {
  const { tiers, currency, unit } = product;
  const quantity = useWatch<AddToCartDetails, "quantity">({ name: "quantity" });
  const { minQuantity: activeMinimum } = resolvePrice(tiers, Number(quantity));

  return (
    <section aria-label="Prices by quantity">
      <p className="text-xs text-muted-foreground">
        Price per {unit} in {currency}
      </p>
      <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-3">
        {tiers.map((tier, index) => {
          const next = tiers[index + 1];
          const active = tier.minQuantity === activeMinimum;
          return (
            <div key={tier.minQuantity} className="flex flex-col-reverse justify-end">
              <dt className="text-xs text-muted-foreground">
                {next
                  ? `${tier.minQuantity} - ${next.minQuantity - 1} ${unit}s`
                  : `${tier.minQuantity} or more ${unit}s`}
                {active && <span className="block font-medium text-primary-text">Your quantity</span>}
              </dt>
              <dd
                className={cn(
                  "font-mono text-xl font-semibold",
                  active ? "text-primary-text" : "text-foreground",
                )}
              >
                {formatMoney(tier.unitPrice, currency)}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
