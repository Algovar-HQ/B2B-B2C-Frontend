// coding-standard: maintained
import { ChevronRight, CircleUserRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Panel } from "@/components/common";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { siteData } from "@/lib/site";
import { getProfile } from "@/services/account";
import RemoveButton from "./RemoveButton";

const rowClassName = "flex min-h-5 items-center gap-3 hover:underline focus-visible:outline-2 focus-visible:outline-ring";

/** One line of a settings card: its name, a value at the right, and a chevron when it opens a page. */
function SettingsRow({ label, href, value }: { label: string; href?: string; value?: string }) {
  const content = (
    <>
      <span className="shrink-0">{label}</span>
      <Text tone="muted" className="ml-auto min-w-0 truncate">{value}</Text>
      {href && <ChevronRight aria-hidden="true" className="size-4 shrink-0" />}
    </>
  );
  return href ? (
    <Link href={href} className={rowClassName}>{content}</Link>
  ) : (
    <Paragraph className="flex min-h-5 items-center gap-3">{content}</Paragraph>
  );
}

function Rows({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-5">{children}</div>;
}

/** Settings as on the reference site: who is signed in, then cards of rows that open each setting. */
export default async function SettingsView() {
  const profile = await getProfile();
  const facts = [
    { name: "Email", value: profile?.email },
    { name: "Phone", value: profile?.phone },
    { name: "Country", value: countryName(profile?.country ?? "") },
  ];

  return (
    <div className="mx-auto max-w-280 lg:py-2">
      <div className="flex flex-wrap items-center gap-6">
        <Text
          aria-hidden="true"
          className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-2xl font-bold text-primary-text sm:size-25 sm:text-4xl"
        >
          {profile?.fullName?.charAt(0)}
        </Text>
        <div className="min-w-0 flex-1 basis-52">
          <Title level={2} as="p" className="leading-6.5 font-bold">{profile?.fullName}</Title>
          <dl className="mt-2 flex flex-col gap-1">
            {facts.map(({ name, value }) => (
              <div key={name} className="flex gap-2">
                <dt className="text-muted-foreground">{name}</dt>
                <dd className="min-w-0 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Button asChild size="md" className="min-h-10 bg-foreground px-4 text-surface hover:bg-foreground/85">
          <Link href="/account/settings/profile">Edit my profile</Link>
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <Panel title="Account information" icon={CircleUserRound}>
          <Rows>
            <SettingsRow label="My profile" href="/account/settings/profile" />
            <SettingsRow label="Addresses" href="/account/addresses" />
            <SettingsRow label="Tax information" href="/account/tax" />
            <SettingsRow label="Business account" href="/business-account" />
          </Rows>
        </Panel>
        <Panel title="Account security" icon={ShieldCheck}>
          <Rows>
            <SettingsRow label="Change password" href="/account/settings/password" />
            <SettingsRow label="Change email" href="/account/settings/email" value={profile?.email} />
            <RemoveButton
              kind="account"
              id="own"
              trigger={
                <Button variant="ghost" className="min-h-5 w-full justify-start gap-3 p-0 font-normal hover:bg-transparent hover:underline">
                  Delete account
                  <ChevronRight aria-hidden="true" className="ml-auto size-4 shrink-0" />
                </Button>
              }
              title="Delete your account?"
              description="Your profile, addresses and lists are removed. Records the law requires, such as invoices, are kept. You cannot undo this."
              confirmLabel="Delete account"
            />
          </Rows>
        </Panel>
        <Panel title="Preferences" icon={SlidersHorizontal}>
          <Rows>
            <SettingsRow label="Email preferences" href="/account/settings/notifications" />
            <SettingsRow label="Language and currency" value={siteData.language} />
          </Rows>
        </Panel>
      </div>
    </div>
  );
}
