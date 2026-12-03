// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { CART_COOKIE, cartLineKey, readCartLines } from "@/lib/data/cart";
import { getProduct } from "@/lib/data/products";
import { cartLineSchema, type CartLine } from "@/lib/schemas/cart";
import type { ProductDetail } from "@/types/product";

export type CartActionState =
  | { tone: "success" | "error"; message: string }
  | undefined;

/** Keeps the cookie below the browser's 4 KB limit. */
const MAX_LINES = 20;
const THIRTY_DAYS = 60 * 60 * 24 * 30;

async function saveCartLines(lines: CartLine[]) {
  (await cookies()).set(CART_COOKIE, JSON.stringify(lines), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: THIRTY_DAYS,
  });
}

function fail(message: string): CartActionState {
  return { tone: "error", message };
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
  previousState: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  const parsed = cartLineSchema.safeParse({
    slug: formData.get("slug"),
    options: formData.getAll("option"),
    quantity: formData.get("quantity"),
  });
  if (!parsed.success) return fail("Enter a whole number for the quantity.");

  const added = parsed.data;
  const product = await getProduct(added.slug);
  if (!product?.inStock) return fail("This product is not available.");
  if (
    added.options.length !== product.options.length ||
    !product.options.every((option, index) => option.values.includes(added.options[index]))
  ) {
    return fail("Choose one of the listed options.");
  }

  const lines = await readCartLines();
  const existing = lines.find((line) => cartLineKey(line) === cartLineKey(added));
  const quantity = added.quantity + (existing?.quantity ?? 0);
  const problem =
    quantityProblem(product, added.quantity) ?? quantityProblem(product, quantity);
  if (problem) return fail(problem);
  if (!existing && lines.length >= MAX_LINES) {
    return fail(`The cart holds up to ${MAX_LINES} different items. Remove one first.`);
  }

  await saveCartLines(
    existing
      ? lines.map((line) => (line === existing ? { ...line, quantity } : line))
      : [...lines, added],
  );
  return { tone: "success", message: "Added to cart" };
}

export async function updateCartQuantity(
  previousState: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  const lines = await readCartLines();
  const current = lines.find((line) => cartLineKey(line) === formData.get("key"));
  const product = current && (await getProduct(current.slug));
  if (!product) return fail("This item is no longer in the cart.");

  const parsed = cartLineSchema.shape.quantity.safeParse(formData.get("quantity"));
  if (!parsed.success) return fail("Enter a whole number.");
  const problem = quantityProblem(product, parsed.data);
  if (problem) return fail(problem);

  await saveCartLines(
    lines.map((line) => (line === current ? { ...line, quantity: parsed.data } : line)),
  );
}

export async function removeFromCart(formData: FormData) {
  const lines = await readCartLines();
  await saveCartLines(lines.filter((line) => cartLineKey(line) !== formData.get("key")));
}
