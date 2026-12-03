// coding-standard: maintained
import { z } from "zod";
import { urlText } from "@/schemas/fields.schema";

/** Filters of a supplier list. Empty means no limit. */
export const supplierSearchSchema = z.object({
  q: urlText,
  category: urlText,
  capability: urlText,
});

export type SupplierSearch = z.infer<typeof supplierSearchSchema>;
