// coding-standard: maintained
"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui";
import { useAddMinimumToCart } from "@/hooks/use-cart";

type AddToCartButtonProps = { slug: string; title: string; className?: string };

/** Square button on the picture of a product card: adds its minimum order with the first option values. */
export default function AddToCartButton({ slug, title, className }: AddToCartButtonProps) {
  const { mutate, isPending } = useAddMinimumToCart();

  return (
    <Button
      variant="picture"
      size="icon"
      aria-label={`Add ${title} to cart`}
      isLoading={isPending}
      onClick={() => mutate(slug)}
      className={className}
    >
      {!isPending && <ShoppingCart aria-hidden="true" className="size-5" />}
    </Button>
  );
}
