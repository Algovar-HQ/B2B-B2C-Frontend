// coding-standard: maintained
import type { Review } from "@/types/review";

/** Average with one decimal, such as "4.3". */
export function averageRating(reviews: Review[]) {
  return (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
}
