// coding-standard: maintained
"use client";

import { Rating } from "@/components/common";
import { Button } from "@/components/ui";

type SeeReviewsProps = { average: string; count: number };

/** Stars and the number of reviews below the title, as on the reference site. Scrolls to the reviews of the same product page. */
export default function SeeReviews({ average, count }: SeeReviewsProps) {
  return (
    <Button
      variant="ghost"
      onClick={(event) =>
        // Not an id: Next.js keeps the previous product hidden in the DOM.
        event.currentTarget
          .closest("article")
          ?.querySelector("[data-section=Reviews]")
          ?.scrollIntoView()
      }
      className="h-5 min-h-0 gap-1.5 p-0 text-sm font-normal hover:bg-transparent"
    >
      <Rating value={Number(average)} />
      {average}
      <span className="underline">
        ({count} {count === 1 ? "review" : "reviews"})
      </span>
    </Button>
  );
}
