// coding-standard: maintained
"use client";

import Link from "next/link";
import { Form, type FieldConfig } from "@/components/common";
import { addToCart } from "@/lib/actions/cart";
import { addToCartSchema, type AddToCartDetails } from "@/lib/schemas/cart";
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
      action={addToCart}
      submitLabel={inStock ? "Add to cart" : "Out of stock"}
      submitDisabled={!inStock}
      footerClassName="sticky bottom-0 items-stretch gap-2 bg-surface py-2"
      successTitle="Added to cart"
      successText={
        <Link
          href="/cart"
          className="font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          View cart
        </Link>
      }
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
