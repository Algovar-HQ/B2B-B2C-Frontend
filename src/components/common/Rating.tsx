// coding-standard: maintained
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Five stars, filled up to the rounded value. */
export default function Rating({ value }: { value: number }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={cn(
            "size-4",
            star <= Math.round(value) ? "fill-primary text-primary" : "text-border-strong",
          )}
        />
      ))}
    </span>
  );
}
