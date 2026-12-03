// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { CartView } from "@/components/cart";
import { LoadingText } from "@/components/common";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <h1 className="mb-4 text-xl font-semibold text-foreground">Cart</h1>
      <Suspense fallback={<LoadingText>Loading your cart</LoadingText>}>
        <CartView />
      </Suspense>
    </>
  );
}
