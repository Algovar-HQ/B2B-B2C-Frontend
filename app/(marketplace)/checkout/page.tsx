// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutView } from "@/components/checkout";
import { LoadingText } from "@/components/common";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <h1 className="mb-4 text-xl font-semibold text-foreground">Checkout</h1>
      <Suspense fallback={<LoadingText>Loading checkout</LoadingText>}>
        <CheckoutView />
      </Suspense>
    </>
  );
}
