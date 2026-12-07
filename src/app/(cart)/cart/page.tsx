// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { CartView } from "@/features/cart";
import { LoadingText } from "@/components/common";
import { Title } from "@/components/ui";

export const metadata: Metadata = {
  title: "Shopping cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <Title level={1} className="mb-8 text-tab font-bold">Shopping cart</Title>
      <Suspense fallback={<LoadingText>Loading your cart</LoadingText>}>
        <CartView />
      </Suspense>
    </>
  );
}
