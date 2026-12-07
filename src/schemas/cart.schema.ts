// coding-standard: maintained
import { z } from "zod";
import { wholeNumberText } from "@/schemas/fields.schema";

/**
 * One cart line. `options` holds the chosen values in the product's option order. `selected: false` keeps the line in
 * the cart but leaves it out of the order, as the tick boxes of the cart page do.
 */
export const cartLineSchema = z.object({
  slug: z.string().min(1),
  options: z.array(z.string()),
  quantity: z.coerce.number().int().positive(),
  selected: z.boolean().optional(),
});

export type CartLine = z.infer<typeof cartLineSchema>;

/** What the product page form sends. The server checks the order rules of the product. */
export const addToCartSchema = cartLineSchema.omit({ selected: true }).extend({ quantity: wholeNumberText });

export type AddToCartDetails = z.infer<typeof addToCartSchema>;

/** Lines of the cart, by their keys. */
export const cartKeysSchema = z.array(z.string().min(1)).min(1);
