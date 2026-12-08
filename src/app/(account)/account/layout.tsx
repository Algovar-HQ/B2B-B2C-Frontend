// coding-standard: maintained
import { Suspense } from "react";
import { Sheet } from "@/components/common";
import { AccountHeader } from "@/components/layout";
import AccountNav from "@/components/layout/AccountNav";

/**
 * Customer area with its own chrome, as on the reference site: a gray header bar, round buttons and a gray page with the side menu
 * from `lg`, a menu panel below it.
 */
export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <>
      <AccountHeader />
      <div className="flex flex-1 bg-sidebar text-sm print:bg-surface [&_[data-slot=button]]:rounded-full">
        <div className="sticky top-15 hidden h-[calc(100dvh-var(--spacing)*15)] shrink-0 overflow-y-auto lg:block print:hidden">
          <Suspense>
            <AccountNav />
          </Suspense>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="px-4 pt-3 lg:hidden print:hidden">
            <Sheet triggerLabel="Account menu" title="Account">
              <Suspense>
                <AccountNav expanded />
              </Suspense>
            </Sheet>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
