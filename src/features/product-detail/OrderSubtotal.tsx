// coding-standard: maintained
"use client";

import { useWatch } from "react-hook-form";
import { Paragraph, Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { formatQuantity } from "@/lib/formatQuantity";
import { resolvePrice } from "@/lib/resolvePrice";
import type { AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";

type OrderSubtotalProps = Pick<ProductDetail, "minOrder" | "tiers" | "currency" | "unit">;

/** Subtotal of the chosen quantity in the order panel, as the reference site shows it once a quantity is chosen. */
export default function OrderSubtotal({ minOrder, tiers, currency, unit }: OrderSubtotalProps) {
  const quantity = Number(useWatch<AddToCartDetails, "quantity">({ name: "quantity" }));
  const { unitPrice, totalCents } = resolvePrice(tiers, quantity);
  const valid = Number.isInteger(quantity) && quantity >= minOrder;
  const total = formatMoney(totalCents / 100, currency);

  return (
    <div aria-live="polite" className="text-sm">
      {valid ? (
        <>
          <Paragraph className="flex justify-between gap-3 leading-4.5">
            <Text tone="subtle">Item subtotal ({formatQuantity(quantity, unit)})</Text>
            <Text>{total}</Text>
          </Paragraph>
          <Paragraph className="mt-2 flex justify-between gap-3 text-base leading-5.5 font-semibold">
            Subtotal <Text>{total}</Text>
          </Paragraph>
          <Paragraph className="text-right leading-4.5">
            ({formatMoney(unitPrice, currency)}/{unit})
          </Paragraph>
        </>
      ) : (
        <Paragraph tone="subtle">
          Choose {minOrder} or more {unit}s to see the subtotal.
        </Paragraph>
      )}
    </div>
  );
}
