// coding-standard: maintained
import { Suspense } from "react";
import { Sheet } from "@/components/common";
import AccountNav from "@/components/layout/AccountNav";
import { Alert } from "@/components/ui";

/** Customer area: side menu from `lg`, a menu panel below it. */
export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <div className="lg:grid lg:grid-cols-[var(--layout-sidebar-width)_minmax(0,1fr)] lg:items-start lg:gap-8">
      <aside className="hidden lg:block print:hidden">
        <Suspense>
          <AccountNav />
        </Suspense>
      </aside>
      <div className="mb-2 lg:hidden print:hidden">
        <Sheet triggerLabel="Account menu" title="Account">
          <Suspense>
            <AccountNav />
          </Suspense>
        </Sheet>
      </div>
      <div className="min-w-0">
        <div className="mb-6 print:hidden">
          <Alert title="This is a sample account">
            Nobody is signed in. Forms check what you enter, but nothing is saved. Your wishlist,
            browsing history and Buy again work.
          </Alert>
        </div>
        {children}
      </div>
    </div>
  );
}
