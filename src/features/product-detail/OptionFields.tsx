// coding-standard: maintained
"use client";

import { useWatch } from "react-hook-form";
import { FormFields, type FieldConfig } from "@/components/common";
import { Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { resolvePrice } from "@/lib/resolvePrice";
import { addToCartSchema, type AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";
import QuantityStepper from "./QuantityStepper";

/** Options and quantity inside `PurchaseForm`. The server checks the order rules. */
export default function OptionFields({ product }: { product: ProductDetail }) {
  const { options, images, unit, minOrder, orderIncrement, tiers, currency } = product;
  const chosen = useWatch<AddToCartDetails, "options">({ name: "options" });
  const steps = orderIncrement > 1 ? `, in steps of ${orderIncrement}` : "";

  return (
    <FormFields
      schema={addToCartSchema}
      sections={[
        {
          fields: [
            ...options.map(
              (option, index): FieldConfig<AddToCartDetails> => ({
                name: `options.${index}`,
                type: "radio",
                boxes: true,
                label: `${option.name}: ${chosen[index]}`,
                options: option.values.map((value) => ({
                  value,
                  label: value,
                  image: images.find((image) => image.option === value)?.src,
                })),
              }),
            ),
            {
              name: "quantity",
              type: "custom",
              label: `Quantity (${unit}s)`,
              description: `Minimum order ${minOrder}${steps}`,
              render: ({ value, ...control }) => (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Text size="sm">
                    {formatMoney(resolvePrice(tiers, Number(value)).unitPrice, currency)} per {unit}
                  </Text>
                  <QuantityStepper
                    value={String(value)}
                    minOrder={minOrder}
                    orderIncrement={orderIncrement}
                    {...control}
                  />
                </div>
              ),
            },
          ],
        },
      ]}
    />
  );
}
