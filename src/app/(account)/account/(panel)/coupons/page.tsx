// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { CouponsView } from "@/features/account";

export const metadata: Metadata = {
  title: "Coupons & credit",
  robots: { index: false },
};

export default function CouponsPage({ searchParams }: PageProps<"/account/coupons">) {
  return (
    <>
      <AccountHeading title="Coupons & credit" />
      <Suspense fallback={<LoadingText>Loading your coupons</LoadingText>}>
        <CouponsView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
