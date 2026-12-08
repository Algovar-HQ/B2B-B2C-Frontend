// coding-standard: maintained
import Link from "next/link";
import { Button, Title } from "@/components/ui";
import { accountMenu } from "@/lib/navigation";
import { getSignedInName } from "@/lib/session";
import { siteData } from "@/lib/site";
import SignOutButton from "../SignOutButton";

/** Below the account icon: sign in, or who is signed in and sign out; then the pages of the customer area. */
export default async function AccountPanel() {
  const name = await getSignedInName();

  return (
    <div className="flex flex-col">
      {name === undefined ? (
        <>
          <Title level={5} as="p">{siteData.menus.account.welcome}</Title>
          <Button asChild variant="cta" size="md" className="mt-5 w-full">
            <Link href={siteData.signIn.href}>{siteData.signIn.label}</Link>
          </Button>
        </>
      ) : (
        <Title level={5} as="p">{name ? `Hi, ${name}` : siteData.menus.account.welcome}</Title>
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
      {name !== undefined && <SignOutButton className="-mx-3 justify-start px-3 font-normal" />}
    </div>
  );
}
