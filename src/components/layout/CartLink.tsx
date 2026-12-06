// coding-standard: maintained
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getCart } from "@/services/cart";

/** Icon-only header link. */
export const iconLinkClassName =
  "relative inline-flex min-h-11 min-w-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-ring lg:min-h-0 lg:min-w-0";

async function CartCount() {
  const { items } = await getCart();
  if (items.length === 0) return null;

  return (
    <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-control bg-primary px-1 text-xs leading-none font-semibold text-primary-foreground lg:-top-1 lg:-right-1.5">
      {items.length}
      <span className="sr-only"> items</span>
    </span>
  );
}

/** Header link with the number of different items in the cart. */
export default function CartLink() {
  return (
    <Link href="/cart" className={iconLinkClassName}>
      <ShoppingCart aria-hidden="true" className="size-6" />
      <span className="sr-only">Cart</span>
      <Suspense>
        <CartCount />
      </Suspense>
    </Link>
  );
}
