// coding-standard: maintained
import type { ProductDetail } from "@/types/product";
import type { Review } from "@/types/review";

export type Supplier = {
  slug: string;
  name: string;
  type: string;
  country: string;
  years: string;
  buyersServed: number;
  revenue: string;
  responseTime: string;
  onTimeDispatch: string;
  averageDispatch: string;
  /** Reviews of all its products. */
  reviews: Review[];
  /** What the supplier can customize, taken from its product specifications. */
  capabilities: string[];
  products: ProductDetail[];
};
