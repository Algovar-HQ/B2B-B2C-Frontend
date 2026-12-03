// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookieOptions";
import { CART_COOKIE, cartLineKey, readCartLines } from "@/services/cart";
import { getProduct } from "@/services/products";
import {
  addToCartSchema,
  cartLineSchema,
  type AddToCartDetails,
  type CartLine,
} from "@/schemas/cart.schema";
import { wholeNumberText } from "@/schemas/fields.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";
import type { ProductDetail } from "@/types/product";

/** Keeps the cookie below the browser's 4 KB limit. */
const MAX_LINES = 20;

async function saveCartLines(lines: CartLine[]) {
  (await cookies()).set(CART_COOKIE, JSON.stringify(lines), cookieOptions(30));
}

function quantityProblem(product: ProductDetail, quantity: number) {
  if (quantity < product.minOrder) {
    return `The minimum order is ${product.minOrder}.`;
  }
  if ((quantity - product.minOrder) % product.orderIncrement !== 0) {
    return `Order in steps of ${product.orderIncrement}, starting at ${product.minOrder}.`;
  }
}

export async function addToCart(
  input: AddToCartDetails,
): Promise<FormResult<AddToCartDetails>> {
  const { fieldErrors } = validateForm(addToCartSchema, input);
  if (fieldErrors) return { fieldErrors };

  const added = cartLineSchema.parse(input);
  const product = await getProduct(added.slug);
  if (!product?.inStock) return { error: "This product is not available." };
  if (
    added.options.length !== product.options.length ||
    !product.options.every((option, index) => option.values.includes(added.options[index]))
  ) {
    return { error: "Choose one of the listed options." };
  }

  const lines = await readCartLines();
  const existing = lines.find((line) => cartLineKey(line) === cartLineKey(added));
  const quantity = added.quantity + (existing?.quantity ?? 0);
  const problem =
    quantityProblem(product, added.quantity) ?? quantityProblem(product, quantity);
  if (problem) return { fieldErrors: { quantity: [problem] } };
  if (!existing && lines.length >= MAX_LINES) {
    return { error: `The cart holds up to ${MAX_LINES} different items. Remove one first.` };
  }

  await saveCartLines(
    existing
      ? lines.map((line) => (line === existing ? { ...line, quantity } : line))
      : [...lines, added],
  );
  return { message: "Added to cart", link: { href: "/cart", label: "View cart" } };
}

export async function updateCartQuantity({
  key,
  quantity,
}: {
  key: string;
  quantity: string;
}): Promise<FormResult> {
  const lines = await readCartLines();
  const current = lines.find((line) => cartLineKey(line) === key);
  const product = current && (await getProduct(current.slug));
  if (!product) return { error: "This item is no longer in the cart." };

  const parsed = wholeNumberText.safeParse(quantity);
  if (!parsed.success) return { fieldErrors: { quantity: ["Enter a whole number."] } };
  const newQuantity = Number(parsed.data);
  const problem = quantityProblem(product, newQuantity);
  if (problem) return { fieldErrors: { quantity: [problem] } };

  await saveCartLines(
    lines.map((line) => (line === current ? { ...line, quantity: newQuantity } : line)),
  );
  return {};
}

export async function removeFromCart(key: string): Promise<FormResult> {
  const lines = await readCartLines();
  await saveCartLines(lines.filter((line) => cartLineKey(line) !== key));
  return { message: "Item removed from cart" };
}
