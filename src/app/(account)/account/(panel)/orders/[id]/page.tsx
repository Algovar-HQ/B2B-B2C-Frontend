// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { OrderDetails } from "@/features/orders";

export const metadata: Metadata = {
  title: "Order",
  robots: { index: false },
};

export default function OrderPage({ params }: PageProps<"/account/orders/[id]">) {
  return (
    <Suspense fallback={<LoadingText>Loading the order</LoadingText>}>
      <OrderDetails params={params} />
    </Suspense>
  );
}
