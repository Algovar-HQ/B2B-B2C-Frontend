// coding-standard: maintained
"use client";

import { useWatch } from "react-hook-form";
import { Paragraph, Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { resolvePrice } from "@/lib/resolvePrice";
import type { AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";

/** Unit price for each quantity range, side by side. The range of the chosen quantity stands out. */
export default function PriceTiers({ product }: { product: ProductDetail }) {
  const { tiers, currency, unit } = product;
  const quantity = useWatch<AddToCartDetails, "quantity">({ name: "quantity" });
  const { minQuantity: activeMinimum } = resolvePrice(tiers, Number(quantity));

  return (
    <section aria-label="Prices by quantity">
      <Paragraph size="xs" tone="muted">
        Price per {unit} in {currency}
      </Paragraph>
      <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-3">
        {tiers.map((tier, index) => {
          const next = tiers[index + 1];
          const active = tier.minQuantity === activeMinimum;
          return (
            <div key={tier.minQuantity} className="flex flex-col-reverse justify-end">
              <Text as="dt" size="xs" tone="muted">
                {next
                  ? `${tier.minQuantity} - ${next.minQuantity - 1} ${unit}s`
                  : `${tier.minQuantity} or more ${unit}s`}
                {active && <Text tone="primary" strong className="block">Your quantity</Text>}
              </Text>
              <Text
                as="dd"
                size="xl"
                tone={active ? "primary" : undefined}
                strong
                className="font-mono"
              >
                {formatMoney(tier.unitPrice, currency)}
              </Text>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
