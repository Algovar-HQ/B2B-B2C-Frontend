// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { QuotesView } from "@/features/quotes";

export const metadata: Metadata = {
  title: "Quote requests",
  robots: { index: false },
};

export default function QuotesPage() {
  return (
    <>
      <AccountHeading sample title="Quote requests" />
      <Suspense fallback={<LoadingText>Loading your requests</LoadingText>}>
        <QuotesView />
      </Suspense>
    </>
  );
}
