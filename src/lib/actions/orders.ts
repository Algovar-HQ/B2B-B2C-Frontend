// coding-standard: maintained
"use server";

import { addToCart } from "@/lib/actions/cart";
import { getOrder } from "@/services/orders";
import {
  createReturnSchema,
  orderChangeSchema,
  type OrderChange,
  type ReturnDetails,
} from "@/schemas/order.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

/** Puts the items of an order into the cart again, at today's prices. */
export async function reorder(orderId: string): Promise<FormResult> {
  const order = await getOrder(orderId);
  if (!order) return { error: "This order is not available." };

  let added = 0;
  // One after another: each call reads the cart the one before it saved.
  for (const { slug, options, quantity } of order.lines) {
    const { error, fieldErrors } = await addToCart({ slug, options, quantity: String(quantity) });
    if (!error && !fieldErrors) added += 1;
  }
  if (added === 0) return { error: "None of these items can be ordered right now." };
  return {
    message:
      added === order.lines.length
        ? "Added to cart"
        : `${added} of ${order.lines.length} items added to cart. The others cannot be ordered right now.`,
    link: { href: "/cart", label: "View cart" },
  };
}

/** Only checks the request. It changes no order or quote: that needs the API. */
export async function changeOrder(input: OrderChange): Promise<FormResult> {
  return orderChangeSchema.safeParse(input).success
    ? { error: "Nothing was changed. Orders and quotes are not available yet." }
    : { error: "This item is not available." };
}

/** Only checks the request. Nothing is stored or sent until the API exists. */
export async function requestReturn(
  input: ReturnDetails & { orderId: string },
): Promise<FormResult<ReturnDetails>> {
  const order = await getOrder(input.orderId);
  if (!order?.returnable) return { error: "This order cannot be returned." };

  const { fieldErrors } = validateForm(createReturnSchema(order.lines), input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "Your request was not sent. Returns are not available yet." };
}
