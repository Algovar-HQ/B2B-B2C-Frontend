import { z } from "zod";

export const searchSchema = z.object({
  query: z.string().trim().min(1, "Enter a product name, SKU, or supplier").max(120),
  mode: z.enum(["ai", "products", "manufacturers", "worldwide"]).default("products"),
});

export type SearchInput = z.infer<typeof searchSchema>;
