// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { CouponsView } from "@/features/account";

export const metadata: Metadata = {
  title: "Coupons",
  robots: { index: false },
};

export default function CouponsPage({ searchParams }: PageProps<"/account/coupons">) {
  return (
    <>
      <AccountHeading sample title="Coupons" />
      <Suspense fallback={<LoadingText>Loading your coupons</LoadingText>}>
        <CouponsView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
