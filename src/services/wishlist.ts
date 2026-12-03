// coding-standard: maintained
import "server-only";
import { cookies } from "next/headers";
import { z } from "zod";

export const WISHLIST_COOKIE = "wishlist";

/** Slugs of the saved products, newest first. A cookie until accounts exist. */
export async function getWishlist(): Promise<string[]> {
  const value = (await cookies()).get(WISHLIST_COOKIE)?.value;
  if (!value) return [];
  try {
    return z.array(z.string()).parse(JSON.parse(value));
  } catch {
    return [];
  }
}
