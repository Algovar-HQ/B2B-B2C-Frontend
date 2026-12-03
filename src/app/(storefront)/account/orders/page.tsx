// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { OrdersView } from "@/features/orders";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false },
};

export default function OrdersPage({ searchParams }: PageProps<"/account/orders">) {
  return (
    <>
      <AccountHeading sample title="Orders" />
      <Suspense fallback={<LoadingText>Loading your orders</LoadingText>}>
        <OrdersView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
