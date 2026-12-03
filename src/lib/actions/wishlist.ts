// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookieOptions";
import { getProduct } from "@/services/products";
import { getSupplier } from "@/services/suppliers";
import { getWishlist, WISHLIST_COOKIES } from "@/services/wishlist";
import { wishlistItemSchema, type WishlistItem } from "@/schemas/wishlist.schema";
import type { FormResult } from "@/types/form";

/** Keeps the cookie below the browser's 4 KB limit. */
const MAX_SAVED = 40;

/** Saves the product or supplier, or removes it when it is already saved. */
export async function toggleWishlist(input: WishlistItem): Promise<FormResult> {
  const item = wishlistItemSchema.safeParse(input).data;
  if (!item) return { error: "This item is not available." };

  const { kind, slug } = item;
  const saved = await getWishlist(kind);
  const remove = saved.includes(slug);
  const exists = kind === "product" ? getProduct(slug) : getSupplier(slug);
  if (!remove && !(await exists)) return { error: "This item is not available." };

  const next = remove ? saved.filter((entry) => entry !== slug) : [slug, ...saved].slice(0, MAX_SAVED);
  (await cookies()).set(WISHLIST_COOKIES[kind], JSON.stringify(next), cookieOptions(365));
  return remove
    ? { message: "Removed from wishlist" }
    : {
        message: "Saved to wishlist",
        link: {
          href: kind === "product" ? "/account/wishlist" : "/account/wishlist?show=suppliers",
          label: "View wishlist",
        },
      };
}
