// coding-standard: maintained
"use client";

import { Panel } from "@/components/common";
import { Paragraph, Text } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { siteData } from "@/lib/site";
import type { Market } from "@/types/market";
import BusinessPanel from "./BusinessPanel";
import ContactPanel from "./ContactPanel";
import EmailForm from "./EmailForm";
import NotificationsForm from "./NotificationsForm";
import PasswordForm from "./PasswordForm";
import ProfileForm from "./ProfileForm";
import RemoveButton from "./RemoveButton";
import SessionList from "./SessionList";
import TwoStepPanel from "./TwoStepPanel";

type Option = { value: string; label: string };

/** Every setting of the signed-in account, read from the backend. `RequireSignIn` loaded it first. */
export default function AccountSettings({
  countries,
  timeZones,
  markets,
}: {
  countries?: Option[];
  timeZones?: Option[];
  /** Names the numbers of the company or store after its country. */
  markets?: Market[];
}) {
  const { data: profile } = useProfile();
  if (!profile) return null;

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
      <TwoStepPanel on={Boolean(profile?.twoStep)} />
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
      <BusinessPanel markets={markets} timeZones={timeZones} />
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
