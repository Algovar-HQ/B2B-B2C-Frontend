// coding-standard: maintained
import Link from "next/link";
import { Panel } from "@/components/common";
import { Button, Paragraph, Text } from "@/components/ui";
import { siteData } from "@/lib/site";
import { getProfile } from "@/services/account";
import EmailForm from "./EmailForm";
import NotificationsForm from "./NotificationsForm";
import PasswordForm from "./PasswordForm";
import ProfileForm from "./ProfileForm";
import RemoveButton from "./RemoveButton";

export default async function SettingsView() {
  const { fullName, phone, email } = await getProfile();

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Profile">
        <ProfileForm fullName={fullName} phone={phone} />
      </Panel>
      <Panel title="Email">
        <Paragraph className="mb-4">
          You sign in with <Text strong>{email}</Text>.
        </Paragraph>
        <EmailForm />
      </Panel>
      <Panel title="Password">
        <PasswordForm />
      </Panel>
      <Panel title="Email notifications">
        <Paragraph tone="muted" className="mb-4">
          Emails about your orders always come.
        </Paragraph>
        <NotificationsForm />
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
