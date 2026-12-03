// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { AddressesView } from "@/features/account";

export const metadata: Metadata = {
  title: "Addresses",
  robots: { index: false },
};

export default function AddressesPage() {
  return (
    <>
      <AccountHeading sample title="Addresses" />
      <Suspense fallback={<LoadingText>Loading your addresses</LoadingText>}>
        <AddressesView />
      </Suspense>
    </>
  );
}
