// coding-standard: maintained
import { z } from "zod";
import { urlText } from "@/schemas/fields.schema";

/** Empty form fields arrive as "", which must mean "no limit" and not 0. */
const limit = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.coerce.number().nonnegative().optional().catch(undefined),
);

/** URL search params of `/search`. Invalid values fall back instead of failing. */
export const productSearchSchema = z.object({
  q: urlText,
  /** Which results the page shows for the same words. */
  tab: z.enum(["products", "suppliers", "worldwide"]).catch("products"),
  category: urlText,
  brand: z.preprocess(
    (value) => (typeof value === "string" ? [value] : value),
    z.array(z.string()).catch([]),
  ),
  country: urlText,
  minPrice: limit,
  maxPrice: limit,
  maxOrder: limit,
  inStock: z.literal("on").optional().catch(undefined),
  sort: z.enum(["best", "price-asc", "price-desc", "moq"]).catch("best"),
  page: z.coerce.number().int().positive().catch(1),
});

export type ProductSearch = z.infer<typeof productSearchSchema>;
