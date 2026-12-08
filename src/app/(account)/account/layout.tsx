// coding-standard: maintained
import { Suspense } from "react";
import { AccountHeader } from "@/components/layout";
import AccountNav from "@/components/layout/AccountNav";

/**
 * Customer area with its own chrome, as on the reference site: a gray header bar, round buttons and a gray page with
 * the side menu from `lg`; below it the menu opens from the header.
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
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>
    </>
  );
}
