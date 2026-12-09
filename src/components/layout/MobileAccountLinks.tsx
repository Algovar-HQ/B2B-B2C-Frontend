// coding-standard: maintained
"use client";

import { useProfile } from "@/hooks/queries/use-account";
import { accountMenu } from "@/lib/navigation";
import { siteData } from "@/lib/site";
import HeaderLinks from "./HeaderLinks";
import SignOutButton from "./SignOutButton";

/** Account links of the mobile menu: sign in and register for visitors, sign out once signed in. */
export default function MobileAccountLinks() {
  const { data: profile } = useProfile();

  return (
    <>
      <HeaderLinks
        label="Account"
        items={profile ? accountMenu : [siteData.signIn, ...siteData.accountLinks, ...accountMenu]}
      />
      {profile && <SignOutButton sheetClose className="min-h-11 w-full px-0" />}
    </>
  );
}
