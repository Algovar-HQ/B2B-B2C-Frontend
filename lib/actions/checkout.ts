// coding-standard: maintained
"use server";

import { z } from "zod";
import { getCart } from "@/lib/data/cart";
import { getMarkets } from "@/lib/data/markets";
import { createCheckoutSchema, type CheckoutDetails } from "@/lib/schemas/checkout";

export type CheckoutResult = {
  fieldErrors?: Partial<Record<keyof CheckoutDetails, string[]>>;
  error?: string;
};

/**
 * Checks the details and the cart. It stores nothing and places no order: that needs
 * the API for shipping, tax and payment.
 */
export async function checkCheckoutDetails(input: CheckoutDetails): Promise<CheckoutResult> {
  const [markets, { items }] = await Promise.all([getMarkets(), getCart()]);
  if (items.length === 0) return { error: "Your cart is empty." };
  if (items.some((item) => !item.product.inStock)) {
    return { error: "An item in your cart is out of stock. Remove it to continue." };
  }

  const parsed = createCheckoutSchema(markets).safeParse(input);
  if (parsed.success) return {};
  const { fieldErrors } = z.flattenError(parsed.error);
  return { fieldErrors };
}
