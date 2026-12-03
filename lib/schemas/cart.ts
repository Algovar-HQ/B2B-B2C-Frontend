// coding-standard: maintained
import { z } from "zod";

/** One cart line. `options` holds the chosen values in the product's option order. */
export const cartLineSchema = z.object({
  slug: z.string().min(1),
  options: z.array(z.string()),
  quantity: z.coerce.number().int().positive(),
});

export type CartLine = z.infer<typeof cartLineSchema>;
