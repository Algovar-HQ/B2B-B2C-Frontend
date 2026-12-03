// coding-standard: maintained
import { z } from "zod";
import { wholeNumberText } from "@/schemas/fields.schema";

/** One cart line. `options` holds the chosen values in the product's option order. */
export const cartLineSchema = z.object({
  slug: z.string().min(1),
  options: z.array(z.string()),
  quantity: z.coerce.number().int().positive(),
});

export type CartLine = z.infer<typeof cartLineSchema>;

/** What the product page form sends. The server checks the order rules of the product. */
export const addToCartSchema = cartLineSchema.extend({ quantity: wholeNumberText });

export type AddToCartDetails = z.infer<typeof addToCartSchema>;
