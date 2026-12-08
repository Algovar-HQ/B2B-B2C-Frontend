// coding-standard: maintained
import { accountMenu } from "@/lib/navigation";
import { getSignedInName } from "@/lib/session";
import { siteData } from "@/lib/site";
import HeaderLinks from "./HeaderLinks";
import SignOutButton from "./SignOutButton";

/** Account links of the mobile menu: sign in and register for visitors, sign out when signed in. Wrap in `<Suspense>`. */
export default async function MobileAccountLinks() {
  const signedIn = (await getSignedInName()) !== undefined;

  return (
    <>
      <HeaderLinks
        label="Account"
        items={signedIn ? accountMenu : [siteData.signIn, ...siteData.accountLinks, ...accountMenu]}
      />
      {signedIn && <SignOutButton className="-ml-3 font-normal" />}
    </>
  );
}
