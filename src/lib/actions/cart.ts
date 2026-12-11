// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { cookieOptions } from "@/lib/cookieOptions";
import { CART_COOKIE, cartLineKey, readCartLines } from "@/services/cart";
import { getProduct } from "@/services/products";
import { getWishlist, MAX_SAVED, WISHLIST_COOKIES } from "@/services/wishlist";
import {
  addToCartSchema,
  cartKeysSchema,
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

/** Whether `options` holds one listed value of every option of the product, in its order. */
function validOptions(product: ProductDetail, options: string[]) {
  return (
    options.length === product.options.length &&
    product.options.every((option, index) => option.values.includes(options[index]))
  );
}

export async function addToCart(
  input: AddToCartDetails,
): Promise<FormResult<AddToCartDetails>> {
  const { fieldErrors } = validateForm(addToCartSchema, input);
  if (fieldErrors) return { fieldErrors };

  const added = cartLineSchema.parse(input);
  const product = await getProduct(added.slug);
  if (!product?.inStock) return { error: "This product is not available." };
  if (!validOptions(product, added.options)) {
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

/** Adds the product at its minimum order with the first value of each option, as the button of a product card does. */
export async function addMinimumToCart(slug: string): Promise<FormResult> {
  const parsed = z.string().min(1).safeParse(slug);
  const product = parsed.success ? await getProduct(parsed.data) : undefined;
  if (!product) return { error: "This product is not available." };

  const { fieldErrors, ...result } = await addToCart({
    slug: product.slug,
    options: product.options.map((option) => option.values[0]),
    quantity: String(product.minOrder),
  });
  // The card has no quantity field to show the problem below.
  return fieldErrors ? { error: fieldErrors.quantity?.[0] ?? "This product is not available." } : result;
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

export async function removeFromCart(keys: string[]): Promise<FormResult> {
  const removed = cartKeysSchema.safeParse(keys).data;
  if (!removed) return { error: "Choose what to remove." };
  const lines = await readCartLines();
  await saveCartLines(lines.filter((line) => !removed.includes(cartLineKey(line))));
  return { message: removed.length === 1 ? "Item removed from cart" : "Items removed from cart" };
}

/** Ticks or unticks lines: only the ticked ones count in the totals and go to checkout. */
export async function setCartSelection(input: { keys: string[]; selected: boolean }): Promise<FormResult> {
  const parsed = z.object({ keys: cartKeysSchema, selected: z.boolean() }).safeParse(input).data;
  if (!parsed) return { error: "Choose the items." };
  const lines = await readCartLines();
  await saveCartLines(
    lines.map((line) =>
      parsed.keys.includes(cartLineKey(line)) ? { ...line, selected: parsed.selected } : line,
    ),
  );
  return {};
}

/** Changes the options of a line. A line with the same options takes its quantity. */
export async function changeCartOptions(input: { key: string; options: string[] }): Promise<FormResult> {
  const parsed = z.object({ key: z.string(), options: z.array(z.string()) }).safeParse(input).data;
  const lines = await readCartLines();
  const current = parsed && lines.find((line) => cartLineKey(line) === parsed.key);
  const product = current && (await getProduct(current.slug));
  if (!parsed || !current || !product) return { error: "This item is no longer in the cart." };
  if (!validOptions(product, parsed.options)) return { error: "Choose one of the listed options." };

  const changed = { ...current, options: parsed.options };
  const same = lines.find((line) => line !== current && cartLineKey(line) === cartLineKey(changed));
  if (!same) {
    await saveCartLines(lines.map((line) => (line === current ? changed : line)));
    return {};
  }
  const quantity = same.quantity + current.quantity;
  const problem = quantityProblem(product, quantity);
  if (problem) return { error: problem };
  await saveCartLines(
    lines.filter((line) => line !== current).map((line) => (line === same ? { ...line, quantity } : line)),
  );
  return {};
}

/** Saves the products of the lines to the wishlist and takes the lines out of the cart. */
export async function moveToWishlist(keys: string[]): Promise<FormResult> {
  const moved = cartKeysSchema.safeParse(keys).data;
  const lines = await readCartLines();
  const movedLines = lines.filter((line) => moved?.includes(cartLineKey(line)));
  if (movedLines.length === 0) return { error: "This item is no longer in the cart." };

  const saved = await getWishlist("product");
  const slugs = [...new Set(movedLines.map((line) => line.slug))].filter((slug) => !saved.includes(slug));
  const cookieStore = await cookies();
  cookieStore.set(WISHLIST_COOKIES.product, JSON.stringify([...slugs, ...saved].slice(0, MAX_SAVED)), cookieOptions(365));
  await saveCartLines(lines.filter((line) => !movedLines.includes(line)));
  return { message: "Moved to wishlist", link: { href: "/account/wishlist", label: "View wishlist" } };
}
