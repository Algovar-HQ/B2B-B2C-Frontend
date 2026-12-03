// coding-standard: maintained
"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui";
import { useToggleWishlist } from "@/hooks/use-wishlist";
import { cn } from "@/lib/utils";
import type { WishlistItem } from "@/schemas/wishlist.schema";

/** `WishlistToggle` knows whether the item is saved. */
export default function WishlistButton({ saved, ...item }: WishlistItem & { saved: boolean }) {
  const { mutate, isPending } = useToggleWishlist();

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Save to wishlist"
      aria-pressed={saved}
      disabled={isPending}
      onClick={() => mutate(item)}
    >
      <Heart aria-hidden="true" className={cn("size-5", saved && "fill-primary text-primary")} />
    </Button>
  );
}
