// coding-standard: maintained
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { Paragraph, Text } from "@/components/ui";
import { getProfile } from "@/services/account";
import EmailForm from "./EmailForm";
import NotificationsForm from "./NotificationsForm";
import PasswordForm from "./PasswordForm";
import ProfileForm from "./ProfileForm";

/** The settings that open on a page of their own from the cards of the settings. */
export const settingsSections = {
  profile: "My profile",
  email: "Change email",
  password: "Change password",
  notifications: "Email preferences",
};

type SettingsSectionProps = Pick<PageProps<"/account/settings/[section]">, "params">;

/** One setting with its form, below a path back to the settings. */
export default async function SettingsSection({ params }: SettingsSectionProps) {
  const { section } = await params;
  if (!Object.hasOwn(settingsSections, section)) notFound();
  const title = settingsSections[section as keyof typeof settingsSections];
  const profile = await getProfile();

  return (
    <div className="mx-auto max-w-280">
      <Breadcrumb items={[{ label: "Account settings", href: "/account/settings" }, { label: title }]} />
      <AccountHeading title={title} />
      <div className="max-w-2xl">
        {section === "profile" && <ProfileForm fullName={profile?.fullName ?? ""} phone={profile?.phone ?? ""} />}
        {section === "email" && (
          <>
            <Paragraph className="mb-4">
              You sign in with <Text strong>{profile?.email}</Text>.
            </Paragraph>
            <EmailForm />
          </>
        )}
        {section === "password" && <PasswordForm />}
        {section === "notifications" && (
          <>
            <Paragraph tone="muted" className="mb-4">Emails about your orders always come.</Paragraph>
            <NotificationsForm />
          </>
        )}
      </div>
    </div>
  );
}
