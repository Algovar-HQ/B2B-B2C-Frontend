// coding-standard: maintained
import { z } from "zod";

const text = z.string().trim().catch("");

/** Filters of a supplier list. Empty means no limit. */
export const supplierSearchSchema = z.object({ q: text, category: text, capability: text });

export type SupplierSearch = z.infer<typeof supplierSearchSchema>;
