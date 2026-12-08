// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { PaymentsView } from "@/features/account";

export const metadata: Metadata = {
  title: "Payment management",
  robots: { index: false },
};

export default function PaymentsPage() {
  return (
    <>
      <AccountHeading title="Payment management" />
      <Suspense fallback={<LoadingText>Loading your payments</LoadingText>}>
        <PaymentsView />
      </Suspense>
    </>
  );
}
