// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import { Form } from "@/components/common";
import { useAddToCart } from "@/hooks/queries/use-cart";
import { addToCartSchema } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";

type PurchaseFormProps = { product: ProductDetail; children: ReactNode };

/** Holds the chosen options and quantity for the parts of the product page that use them. */
export default function PurchaseForm({ product, children }: PurchaseFormProps) {
  return (
    <Form
      schema={addToCartSchema}
      defaultValues={{
        slug: product.slug,
        options: product.options.map((option) => option.values[0]),
        quantity: String(product.minOrder),
      }}
      mutation={useAddToCart()}
    >
      {children}
    </Form>
  );
}
