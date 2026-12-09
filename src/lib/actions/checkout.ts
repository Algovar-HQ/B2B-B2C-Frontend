// coding-standard: maintained
"use server";

import { getCart } from "@/services/cart";
import { getMarkets } from "@/services/markets";
import { createCheckoutSchema, type CheckoutDetails } from "@/schemas/checkout.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

/**
 * Checks the details and the cart. It stores nothing and places no order: that needs
 * the API for shipping, tax and payment.
 */
export async function checkCheckoutDetails(
  input: CheckoutDetails,
): Promise<FormResult<CheckoutDetails>> {
  const [markets, { selectedItems: items }] = await Promise.all([getMarkets(), getCart()]);
  if (items.length === 0) return { error: "Select the items to order in your cart." };
  if (items.some((item) => !item.product.inStock)) {
    return { error: "An item in your cart is out of stock. Remove it to continue." };
  }

  const { fieldErrors } = validateForm(createCheckoutSchema(markets), input);
  return fieldErrors
    ? { fieldErrors }
    : { message: "Your details are complete. No order was placed." };
}
