// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookieOptions";
import { getProduct } from "@/services/products";
import { getWishlist, WISHLIST_COOKIE } from "@/services/wishlist";
import type { FormResult } from "@/types/form";

/** Keeps the cookie below the browser's 4 KB limit. */
const MAX_SAVED = 40;

/** Saves the product, or removes it when it is already saved. */
export async function toggleWishlist(slug: string): Promise<FormResult> {
  const saved = await getWishlist();
  const remove = saved.includes(slug);
  if (!remove && !(await getProduct(slug))) return { error: "This product is not available." };

  const next = remove ? saved.filter((item) => item !== slug) : [slug, ...saved].slice(0, MAX_SAVED);
  (await cookies()).set(WISHLIST_COOKIE, JSON.stringify(next), cookieOptions(365));
  return remove
    ? { message: "Removed from wishlist" }
    : { message: "Saved to wishlist", link: { href: "/wishlist", label: "View wishlist" } };
}
