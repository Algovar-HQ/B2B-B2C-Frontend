// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { ReturnView } from "@/features/orders";

export const metadata: Metadata = {
  title: "Return or refund",
  robots: { index: false },
};

export default function ReturnPage({ params }: PageProps<"/account/orders/[id]/return">) {
  return (
    <Suspense fallback={<LoadingText>Loading the order</LoadingText>}>
      <ReturnView params={params} />
    </Suspense>
  );
}
