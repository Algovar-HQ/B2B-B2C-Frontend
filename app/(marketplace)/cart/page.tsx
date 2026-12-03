// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { CartView } from "@/components/cart";

export const metadata: Metadata = {
  title: "Cart — B2B / B2C",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <h1 className="mb-4 text-xl font-semibold text-foreground">Cart</h1>
      <Suspense
        fallback={
          <p role="status" className="text-sm text-muted-foreground">
            Loading your cart
          </p>
        }
      >
        <CartView />
      </Suspense>
    </>
  );
}
