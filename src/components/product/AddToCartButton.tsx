// coding-standard: maintained
"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui";
import { useAddMinimumToCart } from "@/hooks/use-cart";

type AddToCartButtonProps = { slug: string; title: string; className?: string; compact?: boolean };

/** Square button on the picture of a product card: adds its minimum order with the first option values. */
export default function AddToCartButton({ slug, title, className, compact }: AddToCartButtonProps) {
  const { mutate, isPending } = useAddMinimumToCart();

  return (
    <Button
      variant="picture"
      size={compact ? "icon-xs" : "icon-sm"}
      aria-label={`Add ${title} to cart`}
      isLoading={isPending}
      onClick={() => mutate(slug)}
      className={className}
    >
      {!isPending && <ShoppingCart aria-hidden="true" className={compact ? "size-3.5" : "size-4"} />}
    </Button>
  );
}
