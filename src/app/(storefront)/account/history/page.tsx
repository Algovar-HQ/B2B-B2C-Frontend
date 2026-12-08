// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { HistoryView } from "@/features/account";

export const metadata: Metadata = {
  title: "Browsing history",
  robots: { index: false },
};

export default function HistoryPage() {
  return (
    <>
      <AccountHeading title="Browsing history" />
      <Suspense fallback={<LoadingText>Loading your history</LoadingText>}>
        <HistoryView />
      </Suspense>
    </>
  );
}
