// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { InvoiceView } from "@/features/orders";

export const metadata: Metadata = {
  title: "Invoice",
  robots: { index: false },
};

export default function InvoicePage({ params }: PageProps<"/account/orders/[id]/invoice">) {
  return (
    <Suspense fallback={<LoadingText>Loading the invoice</LoadingText>}>
      <InvoiceView params={params} />
    </Suspense>
  );
}
