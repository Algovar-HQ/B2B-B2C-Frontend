// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { Title } from "@/components/ui";
import { AccountOverview } from "@/features/account";
import { OrderOverview } from "@/features/orders";

export const metadata: Metadata = {
  title: "My account",
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <>
      <AccountHeading sample title="My account" />
      <Suspense fallback={<LoadingText>Loading your account</LoadingText>}>
        <section className="mb-8">
          <Title level={2} className="mb-4">Orders</Title>
          <OrderOverview />
        </section>
        <AccountOverview />
      </Suspense>
    </>
  );
}
