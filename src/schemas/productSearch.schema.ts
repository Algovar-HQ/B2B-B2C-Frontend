// coding-standard: maintained
import { z } from "zod";
import { urlText } from "@/schemas/fields.schema";

/** Empty form fields arrive as "", which must mean "no limit" and not 0. */
const limit = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.coerce.number().nonnegative().optional().catch(undefined),
);

/** A param that can repeat: one value arrives as a string. */
const list = z.preprocess(
  (value) => (typeof value === "string" ? [value] : value),
  z.array(z.string()).catch([]),
);

/** URL search params of `/search`. Invalid values fall back instead of failing. */
export const productSearchSchema = z.object({
  q: urlText,
  /** Which results the page shows for the same words. */
  tab: z.enum(["products", "suppliers", "worldwide"]).catch("products"),
  category: urlText,
  brand: list,
  country: list,
  /** Product attributes as "Name: Value", such as "Material: Cotton". */
  spec: list,
  certificate: list,
  minPrice: limit,
  maxPrice: limit,
  maxOrder: limit,
  /** Lowest average review score of the supplier, such as 4.5. */
  minRating: limit,
  /** Fewest years the supplier has sold here. */
  minYears: limit,
  manufacturer: z.literal("on").optional().catch(undefined),
  inStock: z.literal("on").optional().catch(undefined),
  sort: z.enum(["best", "price-asc", "price-desc", "moq"]).catch("best"),
  page: z.coerce.number().int().positive().catch(1),
});

export type ProductSearch = z.infer<typeof productSearchSchema>;

/** Values behind the quick filter chips of the results, such as "MOQ ≤ 5". */
export const chipValues = { lowOrder: 5, minYears: 5, minRating: 4.5 } as const;
