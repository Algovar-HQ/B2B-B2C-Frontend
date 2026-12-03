// coding-standard: maintained
"use client";

import { Rating } from "@/components/common";
import { Button } from "@/components/ui";

type SeeReviewsProps = { average: string; count: number };

/** Rating below the title. Scrolls to the reviews of the same product page. */
export default function SeeReviews({ average, count }: SeeReviewsProps) {
  return (
    <Button
      variant="link"
      onClick={(event) =>
        // Not an id: Next.js keeps the previous product hidden in the DOM.
        event.currentTarget
          .closest("article")
          ?.querySelector("[data-section=Reviews]")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      className="min-h-9 px-0"
    >
      <Rating value={Number(average)} />
      {average} ({count} {count === 1 ? "review" : "reviews"})
    </Button>
  );
}
