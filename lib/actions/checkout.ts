// coding-standard: maintained
"use server";

import { z } from "zod";
import { getCart } from "@/lib/data/cart";
import { getMarkets } from "@/lib/data/markets";
import { createCheckoutSchema, type CheckoutDetails } from "@/lib/schemas/checkout";
import type { FormResult } from "@/types/form";

/**
 * Checks the details and the cart. It stores nothing and places no order: that needs
 * the API for shipping, tax and payment.
 */
export async function checkCheckoutDetails(
  input: CheckoutDetails,
): Promise<FormResult<CheckoutDetails>> {
  const [markets, { items }] = await Promise.all([getMarkets(), getCart()]);
  if (items.length === 0) return { error: "Your cart is empty." };
  if (items.some((item) => !item.product.inStock)) {
    return { error: "An item in your cart is out of stock. Remove it to continue." };
  }

  const parsed = createCheckoutSchema(markets).safeParse(input);
  return parsed.success ? {} : { fieldErrors: z.flattenError(parsed.error).fieldErrors };
}
