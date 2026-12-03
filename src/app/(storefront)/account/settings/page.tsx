// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { SettingsView } from "@/features/account";

export const metadata: Metadata = {
  title: "Account settings",
  robots: { index: false },
};

export default function SettingsPage() {
  return (
    <>
      <AccountHeading sample title="Account settings" />
      <Suspense fallback={<LoadingText>Loading your settings</LoadingText>}>
        <SettingsView />
      </Suspense>
    </>
  );
}
