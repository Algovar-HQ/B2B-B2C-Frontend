// coding-standard: maintained
import { ClipboardList, Globe, Headset, MessageSquareText, Store, User } from "lucide-react";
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

/** Icon links of the customer area header. */
const accountLinks = [
  { label: "Messages", href: "/account/messages", icon: MessageSquareText },
  { label: "Orders", href: "/account/orders", icon: ClipboardList },
];

/**
 * Right side of the header bar. From `lg` every icon opens its panel on hover; below, they are links.
 * `cart={false}` leaves out the cart icon, on the cart page itself. `account` is the bar of the customer area, as on the
 * reference site: the delivery country on one line, the language as text, Start selling, messages, orders and help, and
 * no Create account.
 */
export default function HeaderActions({ cart = true, account = false }: { cart?: boolean; account?: boolean }) {
  return (
    <div className="ml-auto flex items-center text-sm text-foreground lg:gap-7">
      <div className="hidden lg:block">
        <Destination inline={account} />
      </div>
      <div className="hidden lg:block">
        <HoverPanel
          label="Language and currency"
          trigger={
            <span className="flex items-center gap-1.5">
              <Globe aria-hidden="true" className="size-6" />
              {account && siteData.language}
            </span>
          }
        >
          <LanguagePanel />
        </HoverPanel>
      </div>
      {account && (
        <>
          <Link href="/business-account" className="hidden items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-ring lg:flex">
            <Store aria-hidden="true" className="size-6" />
            Start selling
          </Link>
          {accountLinks.map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} className={cn(iconLinkClassName, "hidden lg:inline-flex")}>
              <Icon aria-hidden="true" className="size-6" />
              <span className="sr-only">{label}</span>
            </Link>
          ))}
        </>
      )}
      {cart && (
        <>
          <div className="hidden lg:block">
            <HoverPanel label="Cart" flush trigger={<CartIcon />}>
              <Suspense fallback={<LoadingText />}>
                <CartPanel />
              </Suspense>
            </HoverPanel>
          </div>
          <div className="lg:hidden">
            <CartLink />
          </div>
        </>
      )}
      {account && (
        <Link href="/help/buyer-help-center" className={cn(iconLinkClassName, "hidden lg:inline-flex")}>
          <Headset aria-hidden="true" className="size-6" />
          <span className="sr-only">Help Center</span>
        </Link>
      )}
      <Link href="/account" className={cn(iconLinkClassName, "lg:hidden")}>
        <User aria-hidden="true" className="size-6" />
        <span className="sr-only">My account</span>
      </Link>
      <div className="hidden lg:block">
        <HoverPanel label="Account" trigger={<User aria-hidden="true" className="size-6" />}>
          <AccountPanel />
        </HoverPanel>
      </div>
      {!account && siteData.accountLinks.map(({ label, href }) => (
        <Button key={label} asChild variant="cta" size="md" className="hidden lg:inline-flex">
          <Link href={href}>{label}</Link>
        </Button>
      ))}
    </div>
  );
}
