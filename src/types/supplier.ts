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
  logo: string;
  /** Province or state, shown before the country. */
  region: string;
  /** Checked by the marketplace. Sample value until supplier checks exist. */
  verified: boolean;
  /** Such as "60+ staff" and "4,500+ m²", when the supplier gave them. */
  staff?: string;
  area?: string;
  /** Holds live question sessions for buyers. Sample value until live video exists. */
  live: boolean;
  factoryImages: { src: string; alt: string }[];
  /** Reviews of all its products. */
  reviews: Review[];
  /** What the supplier can customize, taken from its product specifications. */
  capabilities: string[];
  products: ProductDetail[];
};
