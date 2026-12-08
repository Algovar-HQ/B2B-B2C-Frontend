// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { TaxView } from "@/features/account";

export const metadata: Metadata = {
  title: "Tax information",
  robots: { index: false },
};

export default function TaxPage() {
  return (
    <>
      <AccountHeading title="Tax information" />
      <Suspense fallback={<LoadingText>Loading the form</LoadingText>}>
        <TaxView />
      </Suspense>
    </>
  );
}
