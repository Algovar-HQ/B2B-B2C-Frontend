// coding-standard: maintained
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getCart } from "@/lib/data/cart";

/** Header link: icon only on small screens, icon and text from `lg`. */
export const iconLinkClassName =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-1 hover:underline focus-visible:outline-2 focus-visible:outline-ring lg:min-w-0";

async function CartCount() {
  const { items } = await getCart();
  return items.length > 0 && ` (${items.length})`;
}

/** Header link with the number of different items in the cart. */
export default function CartLink() {
  return (
    <Link href="/cart" className={iconLinkClassName}>
      <ShoppingCart aria-hidden="true" className="size-5 lg:size-4" />
      <span>
        <span className="sr-only lg:not-sr-only">Cart</span>
        <Suspense>
          <CartCount />
        </Suspense>
      </span>
    </Link>
  );
}
