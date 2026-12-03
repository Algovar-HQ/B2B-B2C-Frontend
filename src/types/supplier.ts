// coding-standard: maintained
import type { ProductDetail } from "@/types/product";

export type Supplier = {
  name: string;
  country: string;
  years: string;
  /** What the supplier can customize, taken from its product specifications. */
  capabilities: string[];
  products: ProductDetail[];
};
