// coding-standard: maintained
"use client";

import { HeartPlus } from "lucide-react";
import { Tooltip } from "@/components/common";
import { Button } from "@/components/ui";
import { useMoveToWishlist } from "@/hooks/queries/use-cart";

/** Heart icon of a product in the cart: saves it to the wishlist and takes its lines out of the cart. */
export default function MoveToWishlist({ keys, label = "" }: { keys: string[]; label?: string }) {
  const { mutate, isPending } = useMoveToWishlist();

  return (
    <Tooltip content={label}>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={label}
        disabled={isPending}
        onClick={() => mutate(keys)}
        className="size-6 min-h-0 hover:bg-transparent"
      >
        <HeartPlus aria-hidden="true" className="size-6" strokeWidth={1.5} />
      </Button>
    </Tooltip>
  );
}
