// coding-standard: maintained
import { User } from "lucide-react";
import Link from "next/link";
import { NavMenu } from "@/components/common";
import { Button, Paragraph } from "@/components/ui";
import { accountMenu } from "@/lib/navigation";
import { siteData } from "@/lib/site";

/** Sign in, then the pages of the customer area. */
export default function AccountMenu() {
  return (
    <NavMenu
      iconOnly
      label={siteData.signIn.label}
      icon={<User aria-hidden="true" className="size-6" />}
      items={accountMenu}
    >
      <div className="mb-2 flex flex-col gap-3 border-b border-border p-2 pb-4">
        <Paragraph strong>Welcome</Paragraph>
        <Button asChild>
          <Link href={siteData.signIn.href}>{siteData.signIn.label}</Link>
        </Button>
      </div>
    </NavMenu>
  );
}
