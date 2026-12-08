// coding-standard: maintained
import { Menu } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Sheet } from "@/components/common";
import AccountNav from "./AccountNav";
import HeaderActions from "./HeaderActions";
import Logo from "./Logo";

/**
 * Gray bar of the customer area, as on the reference site: logo, the name of the area, then the header icons. Below `lg`
 * a menu button first opens the sections of the area.
 */
export default function AccountHeader() {
  return (
    <header className="sticky top-0 z-sticky bg-sidebar print:hidden">
      <div className="flex h-15 items-center px-2 lg:px-10">
        <div className="lg:hidden">
          <Sheet triggerLabel="Account menu" triggerIcon={<Menu aria-hidden="true" className="size-6" />} title="Account">
            <Suspense>
              <AccountNav expanded />
            </Suspense>
          </Sheet>
        </div>
        <Logo compact />
        <Link
          href="/account"
          className="ml-3 hidden border-l border-border pl-3 text-base leading-5.5 font-semibold sm:block lg:ml-4 lg:pl-4 focus-visible:outline-2 focus-visible:outline-ring"
        >
          My account
        </Link>
        <HeaderActions account />
      </div>
    </header>
  );
}
