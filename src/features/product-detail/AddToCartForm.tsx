// coding-standard: maintained
"use client";

import { Form, type FieldConfig } from "@/components/common";
import { useAddToCart } from "@/hooks/use-cart";
import { addToCartSchema, type AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";

type AddToCartFormProps = Pick<
  ProductDetail,
  "slug" | "inStock" | "options" | "unit" | "minOrder" | "orderIncrement"
>;

/** Options and quantity of a product. The server checks the order rules. */
export default function AddToCartForm({
  slug,
  inStock,
  options,
  unit,
  minOrder,
  orderIncrement,
}: AddToCartFormProps) {
  const steps = orderIncrement > 1 ? `, in steps of ${orderIncrement}` : "";

  return (
    <Form
      schema={addToCartSchema}
      defaultValues={{
        slug,
        options: options.map((option) => option.values[0]),
        quantity: String(minOrder),
      }}
      mutation={useAddToCart()}
      submitLabel={inStock ? "Add to cart" : "Out of stock"}
      submitDisabled={!inStock}
      footerClassName="sticky bottom-0 items-stretch bg-surface py-2"
      sections={[
        {
          fields: [
            ...options.map(
              (option, index): FieldConfig<AddToCartDetails> => ({
                name: `options.${index}`,
                type: "radio",
                boxes: true,
                label: option.name,
                options: option.values.map((value) => ({ value, label: value })),
              }),
            ),
            {
              name: "quantity",
              type: "text",
              label: `Quantity (${unit}s)`,
              description: `Minimum order ${minOrder}${steps}`,
              inputProps: { inputMode: "numeric", autoComplete: "off" },
            },
          ],
        },
      ]}
    />
  );
}
