// coding-standard: maintained
"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui";
import { useToggleWishlist } from "@/hooks/use-wishlist";
import { cn } from "@/lib/utils";

type WishlistButtonProps = { slug: string; saved: boolean };

export default function WishlistButton({ slug, saved }: WishlistButtonProps) {
  const { mutate, isPending } = useToggleWishlist();

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Save to wishlist"
      aria-pressed={saved}
      disabled={isPending}
      onClick={() => mutate(slug)}
    >
      <Heart aria-hidden="true" className={cn("size-5", saved && "fill-primary text-primary")} />
    </Button>
  );
}
