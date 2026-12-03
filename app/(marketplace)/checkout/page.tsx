// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutView } from "@/components/checkout";

export const metadata: Metadata = {
  title: "Checkout — B2B / B2C",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <h1 className="mb-4 text-xl font-semibold text-foreground">Checkout</h1>
      <Suspense
        fallback={
          <p role="status" className="text-sm text-muted-foreground">
            Loading checkout
          </p>
        }
      >
        <CheckoutView />
      </Suspense>
    </>
  );
}
