// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountOverview } from "@/features/account";
import { OrderOverview } from "@/features/orders";

export const metadata: Metadata = {
  title: "My account",
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <Suspense fallback={<LoadingText>Loading your account</LoadingText>}>
      <AccountOverview orders={<OrderOverview />} />
    </Suspense>
  );
}
