// coding-standard: maintained
import { Globe, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { HoverPanel, LoadingText } from "@/components/common";
import { Button } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import CartLink, { CartIcon, iconLinkClassName } from "./CartLink";
import Destination from "./Destination";
import AccountPanel from "./menus/AccountPanel";
import CartPanel from "./menus/CartPanel";
import LanguagePanel from "./menus/LanguagePanel";

/** Right side of the header bar. From `lg` every icon opens its panel on hover; below, they are links. */
export default function HeaderActions() {
  return (
    <div className="ml-auto flex items-center text-sm text-foreground lg:gap-7">
      <div className="hidden lg:block">
        <Destination />
      </div>
      <div className="hidden lg:block">
        <HoverPanel label="Language and currency" trigger={<Globe aria-hidden="true" className="size-6" />}>
          <LanguagePanel />
        </HoverPanel>
      </div>
      <div className="hidden lg:block">
        <HoverPanel label="Cart" trigger={<CartIcon />}>
          <Suspense fallback={<LoadingText />}>
            <CartPanel />
          </Suspense>
        </HoverPanel>
      </div>
      <div className="lg:hidden">
        <CartLink />
      </div>
      <Link href="/account" className={cn(iconLinkClassName, "lg:hidden")}>
        <User aria-hidden="true" className="size-6" />
        <span className="sr-only">My account</span>
      </Link>
      <div className="hidden lg:block">
        <HoverPanel label="Account" trigger={<User aria-hidden="true" className="size-6" />}>
          <AccountPanel />
        </HoverPanel>
      </div>
      {siteData.accountLinks.map(({ label, href }) => (
        <Button key={label} asChild variant="cta" size="md" className="hidden lg:inline-flex">
          <Link href={href}>{label}</Link>
        </Button>
      ))}
    </div>
  );
}
