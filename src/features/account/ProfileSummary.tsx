// coding-standard: maintained
"use client";

import Link from "next/link";
import { Panel } from "@/components/common";
import { Button, Paragraph } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { countryName } from "@/lib/countryName";

/** Who is signed in, from the backend, with the way to the settings. */
export default function ProfileSummary() {
  const { data: profile } = useProfile();
  if (!profile) return null;

  return (
    <Panel title={profile?.fullName}>
      <Paragraph className="wrap-break-word">{profile?.email}</Paragraph>
      {profile?.country && <Paragraph tone="muted">{countryName(profile.country)}</Paragraph>}
      <Button asChild variant="secondary" className="mt-4">
        <Link href="/account/settings">Account settings</Link>
      </Button>
    </Panel>
  );
}
