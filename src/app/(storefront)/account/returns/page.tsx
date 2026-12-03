// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { ReturnsView } from "@/features/orders";

export const metadata: Metadata = {
  title: "Refunds and after-sales",
  robots: { index: false },
};

export default function ReturnsPage() {
  return (
    <>
      <AccountHeading sample title="Refunds and after-sales" />
      <Suspense fallback={<LoadingText>Loading your requests</LoadingText>}>
        <ReturnsView />
      </Suspense>
    </>
  );
}
