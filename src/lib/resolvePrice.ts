// coding-standard: maintained
import type { ProductDetail } from "@/types/product";

/**
 * The price range a quantity falls in and its total. Placeholder for the API's price resolution, shared by
 * the product page and the cart so both show the same amount.
 */
export function resolvePrice(tiers: ProductDetail["tiers"], quantity: number) {
  const tier = tiers.findLast((item) => quantity >= item.minQuantity) ?? tiers[0];
  // Whole cents keep the sums exact.
  return { ...tier, totalCents: Math.round(tier.unitPrice * 100) * quantity };
}
