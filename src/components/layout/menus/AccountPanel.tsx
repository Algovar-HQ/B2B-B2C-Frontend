// coding-standard: maintained
import Link from "next/link";
import { Button, Title } from "@/components/ui";
import { accountMenu } from "@/lib/navigation";
import { siteData } from "@/lib/site";

/** Below the account icon: sign in, then the pages of the customer area. */
export default function AccountPanel() {
  return (
    <div className="flex flex-col">
      <Title level={5} as="p">{siteData.menus.account.welcome}</Title>
      <Button asChild variant="cta" size="md" className="mt-5 w-full">
        <Link href={siteData.signIn.href}>{siteData.signIn.label}</Link>
      </Button>
      <ul className="mt-5 border-t border-border pt-2">
        {accountMenu.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className="flex h-10 items-center hover:underline focus-visible:outline-2 focus-visible:outline-ring">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
