// coding-standard: maintained
"use client";

import { ErrorMessage, LoadingText } from "@/components/common";
import { useProfile } from "@/hooks/queries/use-account";
import { useBusiness } from "@/hooks/queries/use-business-account";
import type { Market } from "@/types/market";
import ApplicationSteps from "./ApplicationSteps";
import BusinessAccountNotice from "./BusinessAccountNotice";

/**
 * The application for a visitor or a business account without its company or store yet; a note for
 * any other signed-in account. Each account starts the steps afresh, also when the page was open before.
 */
export default function BusinessApplication({ markets }: { markets: Market[] }) {
  const { data: profile, isPending } = useProfile();
  const { role, business, isLoading, isError, refetch } = useBusiness();

  if (isPending || isLoading) return <LoadingText>Loading your account</LoadingText>;
  if (isError) return <ErrorMessage retry={() => refetch()} />;
  if (profile && (!role || business)) return <BusinessAccountNotice hasBusiness={Boolean(business)} />;

  return (
    <ApplicationSteps
      key={profile ? `account-${profile?.email}` : "visitor"}
      markets={markets}
      signedInRole={profile ? role : undefined}
      signedInEmail={profile?.email}
    />
  );
}
