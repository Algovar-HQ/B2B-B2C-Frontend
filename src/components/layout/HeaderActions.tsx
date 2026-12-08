// coding-standard: maintained
import { Globe, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { HoverPanel, LoadingText } from "@/components/common";
import { cn } from "@/lib/utils";
import CartLink, { CartIcon, iconLinkClassName } from "./CartLink";
import Destination from "./Destination";
import AccountPanel from "./menus/AccountPanel";
import CartPanel from "./menus/CartPanel";
import LanguagePanel from "./menus/LanguagePanel";
import VisitorLinks from "./VisitorLinks";

/**
 * Right side of the header bar. From `lg` every icon opens its panel on hover; below, they are links.
 * `cart={false}` leaves out the cart icon, on the cart page itself.
 */
export default function HeaderActions({ cart = true }: { cart?: boolean }) {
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
      {cart && (
        <>
          <div className="hidden lg:block">
            <HoverPanel label="Cart" flush trigger={<CartIcon />}>
              <Suspense fallback={<LoadingText>Loading the cart</LoadingText>}>
                <CartPanel />
              </Suspense>
            </HoverPanel>
          </div>
          <div className="lg:hidden">
            <CartLink />
          </div>
        </>
      )}
      <Link href="/account" className={cn(iconLinkClassName, "lg:hidden")}>
        <User aria-hidden="true" className="size-6" />
        <span className="sr-only">My account</span>
      </Link>
      <div className="hidden lg:block">
        <HoverPanel label="Account" trigger={<User aria-hidden="true" className="size-6" />}>
          <Suspense fallback={<LoadingText>Loading your account</LoadingText>}>
            <AccountPanel />
          </Suspense>
        </HoverPanel>
      </div>
      <Suspense>
        <VisitorLinks />
      </Suspense>
    </div>
  );
}
