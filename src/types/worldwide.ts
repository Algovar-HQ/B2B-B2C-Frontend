// coding-standard: maintained
import type worldwide from "@/data/worldwide.json";
import type { ProductDetail } from "@/types/product";

/** Text of the worldwide page, from `src/data/worldwide.json`. */
export type WorldwideData = typeof worldwide;

/** Product with whether the marketplace has checked its supplier. */
export type WorldwideProduct = ProductDetail & { verified: boolean };

/** Products of one category from one supplier country. */
export type IndustryHub = { country: string; category: string; products: WorldwideProduct[] };

/** One product standing for its category: a deal, a best seller or a fast dispatch, with the note below its title. */
export type WorldwidePick = {
  kind: "deal" | "trending" | "fast";
  category: string;
  product: WorldwideProduct;
  note?: string;
};
