// coding-standard: maintained
import Link from "next/link";
import { Suspense } from "react";
import { getCart } from "@/lib/data/cart";

async function CartCount() {
  const { items } = await getCart();
  return items.length > 0 && ` (${items.length})`;
}

/** Header link with the number of different items in the cart. */
export default function CartLink() {
  return (
    <Link href="/cart" className="hover:underline">
      Cart
      <Suspense>
        <CartCount />
      </Suspense>
    </Link>
  );
}
