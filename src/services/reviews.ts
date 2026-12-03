// coding-standard: maintained
import "server-only";
import reviews from "@/data/reviews.json";
import { countryName } from "@/lib/countryName";
import type { Review } from "@/types/review";

/** Sample reviews of these products, newest first. No real buyer wrote them. */
export async function getReviews(productSlugs: string[]): Promise<Review[]> {
  return productSlugs
    .flatMap((slug) => (reviews as Record<string, Review[]>)[slug] ?? [])
    .map((review) => ({ ...review, country: countryName(review.country) }))
    .sort((first, second) => second.date.localeCompare(first.date));
}
