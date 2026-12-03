// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutView } from "@/features/checkout";
import { LoadingText } from "@/components/common";
import { Title } from "@/components/ui";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <Title level={1} className="mb-4">Checkout</Title>
      <Suspense fallback={<LoadingText>Loading checkout</LoadingText>}>
        <CheckoutView />
      </Suspense>
    </>
  );
}
