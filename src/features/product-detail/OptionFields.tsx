// coding-standard: maintained
"use client";

import Image from "next/image";
import { useWatch } from "react-hook-form";
import { FormFields, type FieldConfig } from "@/components/common";
import { Label, Radio, Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { resolvePrice } from "@/lib/resolvePrice";
import { cn, sanitize } from "@/lib/utils";
import { addToCartSchema, type AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";
import QuantityStepper from "./QuantityStepper";

/**
 * Options and quantity inside `PurchaseForm`, as the reference site shows them: a picture for each value that has one,
 * a bordered box for the others, the chosen one with a dark border. The server checks the order rules.
 */
export default function OptionFields({ product }: { product: ProductDetail }) {
  const { unit, minOrder, orderIncrement, tiers, currency } = product;
  const images = sanitize(product?.images, "array");
  const chosen = useWatch<AddToCartDetails, "options">({ name: "options" });
  const steps = orderIncrement > 1 ? `, in steps of ${orderIncrement}` : "";

  return (
    // `data-options`: the side panel scrolls back here.
    <div data-options="">
      <FormFields
        schema={addToCartSchema}
        sections={[
          {
            fields: [
              ...sanitize(product?.options, "array").map(
                (option, index): FieldConfig<AddToCartDetails> => ({
                  name: `options.${index}`,
                  type: "custom",
                  label: `${option?.name}: ${chosen?.[index]}`,
                  render: ({ value, onChange }) => (
                    <div role="radiogroup" aria-label={option?.name} className="flex flex-wrap gap-2">
                      {sanitize(option?.values, "array").map((choice) => {
                        const image = images.find((item) => item?.option === choice)?.src;
                        return (
                          <Label
                            key={choice}
                            className={cn(
                              "relative flex cursor-pointer items-center justify-center overflow-hidden rounded-lg border text-sm font-normal has-focus-visible:outline-2 has-focus-visible:outline-ring",
                              image ? "size-16" : "min-h-9 px-3",
                              value === choice ? "border-2 border-foreground bg-muted" : "border-border-strong hover:border-foreground",
                            )}
                          >
                            <Radio
                              className="sr-only"
                              name={`option-${index}`}
                              value={choice}
                              checked={value === choice}
                              onChange={() => onChange(choice)}
                            />
                            {image ? (
                              <>
                                <Image src={image} alt="" width={64} height={64} className="size-full bg-media object-cover" />
                                <span className="sr-only">{choice}</span>
                              </>
                            ) : (
                              choice
                            )}
                          </Label>
                        );
                      })}
                    </div>
                  ),
                }),
              ),
              {
                name: "quantity",
                type: "custom",
                label: `Quantity (${unit}s)`,
                description: `Minimum order ${minOrder}${steps}`,
                render: ({ value, ...control }) => (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Text className="text-base">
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
    </div>
  );
}
