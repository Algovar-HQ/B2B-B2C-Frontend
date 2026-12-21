// coding-standard: maintained
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Five stars, filled up to the rounded value. `className` sizes the stars. */
export default function Rating({ value, className }: { value: number; className?: string }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={cn(
            "size-4",
            star <= Math.round(value) ? "fill-rating text-rating" : "text-border-strong",
            className,
          )}
        />
      ))}
    </span>
  );
}
