// coding-standard: maintained
"use client";

import Link from "next/link";
import { Button, Title } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { accountMenu } from "@/lib/navigation";
import { siteData } from "@/lib/site";
import SignOutButton from "../SignOutButton";

/** Below the account icon: a greeting or sign in, the pages of the customer area, and sign out. */
export default function AccountPanel() {
  const { data: profile } = useProfile();
  const text = siteData?.menus?.account;

  return (
    <div className="flex flex-col">
      <Title level={5} as="p" className="truncate">
        {profile ? `${text?.greeting} ${profile?.fullName}` : text?.welcome}
      </Title>
      {!profile && (
        <Button asChild variant="cta" size="md" className="mt-5 w-full">
          <Link href={siteData.signIn.href}>{siteData.signIn.label}</Link>
        </Button>
      )}
      <ul className="mt-5 border-t border-border pt-2">
        {accountMenu.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className="flex h-10 items-center hover:underline focus-visible:outline-2 focus-visible:outline-ring">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      {profile && (
        <div className="mt-2 border-t border-border pt-2">
          <SignOutButton className="w-full px-0" />
        </div>
      )}
    </div>
  );
}
