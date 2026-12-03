// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { QuoteDetails } from "@/features/quotes";

export const metadata: Metadata = {
  title: "Quote request",
  robots: { index: false },
};

export default function QuotePage({ params }: PageProps<"/account/quotes/[id]">) {
  return (
    <Suspense fallback={<LoadingText>Loading the request</LoadingText>}>
      <QuoteDetails params={params} />
    </Suspense>
  );
}
