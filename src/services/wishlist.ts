// coding-standard: maintained
import "server-only";
import { cookies } from "next/headers";
import { z } from "zod";

/** Cookie names. Cookies until accounts exist. */
export const WISHLIST_COOKIES = { product: "wishlist", supplier: "savedSuppliers" };

type WishlistKind = keyof typeof WISHLIST_COOKIES;

/** Slugs of the saved products or suppliers, newest first. */
export async function getWishlist(kind: WishlistKind): Promise<string[]> {
  const value = (await cookies()).get(WISHLIST_COOKIES[kind])?.value;
  if (!value) return [];
  try {
    return z.array(z.string()).parse(JSON.parse(value));
  } catch {
    return [];
  }
}
