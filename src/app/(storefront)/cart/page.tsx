// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { CartView } from "@/features/cart";
import { LoadingText } from "@/components/common";
import { Title } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div data-cart>
      <Title level={1} tabIndex={-1} className="mb-4">Cart</Title>
      <Suspense fallback={<LoadingText>Loading your cart</LoadingText>}>
        <CartView />
      </Suspense>
    </div>
  );
}
