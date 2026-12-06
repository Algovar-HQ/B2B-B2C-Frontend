// coding-standard: maintained
import { z } from "zod";
import { urlList, urlText } from "@/schemas/fields.schema";

/** Filters of a supplier list. Empty means no limit. */
export const supplierSearchSchema = z.object({
  q: urlText,
  category: urlText,
  /** Customization the supplier offers; it must offer every one chosen. */
  capability: urlList,
  country: urlList,
});

export type SupplierSearch = z.infer<typeof supplierSearchSchema>;
