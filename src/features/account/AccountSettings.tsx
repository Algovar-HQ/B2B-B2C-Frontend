// coding-standard: maintained
"use client";

import Link from "next/link";
import { EmptyState, ErrorMessage, LoadingText, Panel } from "@/components/common";
import { Button, Paragraph, Text } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { siteData } from "@/lib/site";
import ContactPanel from "./ContactPanel";
import EmailForm from "./EmailForm";
import NotificationsForm from "./NotificationsForm";
import PasswordForm from "./PasswordForm";
import ProfileForm from "./ProfileForm";
import RemoveButton from "./RemoveButton";
import SessionList from "./SessionList";

type Option = { value: string; label: string };

/** Every setting of the signed-in account, read from the backend. */
export default function AccountSettings({
  countries,
  timeZones,
}: {
  countries?: Option[];
  timeZones?: Option[];
}) {
  const { data: profile, isPending, isError, refetch } = useProfile();

  if (isPending) return <LoadingText>Loading your settings</LoadingText>;
  if (isError) return <ErrorMessage retry={() => refetch()} />;
  if (!profile) {
    return (
      <EmptyState
        text="Sign in to see and change the settings of your account."
        href="/sign-in"
        linkLabel="Sign in"
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Profile">
        <ProfileForm
          fullName={profile?.fullName ?? ""}
          phone={profile?.phone ?? ""}
          country={profile?.country ?? ""}
          phoneCountry={profile?.phoneCountry ?? ""}
          timeZone={profile?.timeZone ?? ""}
          countries={countries}
          timeZones={timeZones}
        />
      </Panel>
      <ContactPanel
        title="Email"
        contact="email"
        verified={Boolean(profile?.emailVerified)}
        summary={
          <>
            You sign in with <Text strong>{profile?.email}</Text>.
          </>
        }
      >
        <EmailForm />
      </ContactPanel>
      {profile?.phone ? (
        <ContactPanel
          title="Phone number"
          contact="phone"
          verified={Boolean(profile?.phoneVerified)}
          summary={
            <>
              Sign-in codes by text message go to <Text strong>{profile?.phone}</Text>.
            </>
          }
        />
      ) : (
        <Panel title="Phone number">
          <Paragraph tone="muted">
            Add a phone number to your profile to get sign-in codes by text message.
          </Paragraph>
        </Panel>
      )}
      <Panel title="Password">
        <Paragraph tone="muted" className="mb-4">
          Your other devices are signed out after the change.
        </Paragraph>
        <PasswordForm />
      </Panel>
      <Panel title="Signed-in devices">
        <SessionList />
      </Panel>
      <Panel title="Email notifications">
        <Paragraph tone="muted" className="mb-4">
          Emails about your orders always come.
        </Paragraph>
        <NotificationsForm offers={Boolean(profile?.marketingOptIn)} />
      </Panel>
      <Panel title="Language and currency">
        <Paragraph>{siteData.language}</Paragraph>
        <Paragraph tone="muted" className="mt-1">Others are not available yet.</Paragraph>
      </Panel>
      <Panel title="Business account">
        <Paragraph tone="muted" className="mb-4">
          Companies get wholesale prices and order references after approval.
        </Paragraph>
        <Button asChild variant="secondary">
          <Link href="/business-account">Apply for a business account</Link>
        </Button>
      </Panel>
      <Panel title="Delete account">
        <Paragraph tone="muted">
          Your profile, addresses and lists are removed. Records the law requires, such as invoices,
          are kept.
        </Paragraph>
        <RemoveButton
          kind="account"
          id="own"
          triggerLabel="Delete account"
          title="Delete your account?"
          description="You cannot undo this."
          confirmLabel="Delete account"
        />
      </Panel>
    </div>
  );
}
