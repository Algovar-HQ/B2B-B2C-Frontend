// coding-standard: maintained
import { z } from "zod";

export const wishlistItemSchema = z.object({ kind: z.enum(["product", "supplier"]), slug: z.string() });

export type WishlistItem = z.infer<typeof wishlistItemSchema>;
