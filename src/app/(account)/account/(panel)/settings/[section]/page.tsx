// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { SettingsSection, settingsSections } from "@/features/account";

export const metadata: Metadata = {
  title: "Account settings",
  robots: { index: false },
};

export function generateStaticParams() {
  return Object.keys(settingsSections).map((section) => ({ section }));
}

export default function SettingsSectionPage({ params }: PageProps<"/account/settings/[section]">) {
  return (
    <Suspense fallback={<LoadingText>Loading your settings</LoadingText>}>
      <SettingsSection params={params} />
    </Suspense>
  );
}
