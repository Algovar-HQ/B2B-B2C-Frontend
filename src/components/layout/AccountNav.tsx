// coding-standard: maintained
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Paragraph } from "@/components/ui";
import { accountNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import SignOutButton from "./SignOutButton";

/** Side menu of the customer area. Wrap in `<Suspense>`: the path can be unknown while prerendering. */
export default function AccountNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="flex flex-col gap-4">
      {accountNavigation.map(({ title, items }) => (
        <div key={title}>
          <Paragraph size="xs" tone="muted" strong className="px-3">{title}</Paragraph>
          <ul>
            {items.map(({ label, href }) => {
              const active = href === "/account" ? pathname === href : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-control px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring",
                      active ? "bg-primary-subtle font-semibold text-primary-text" : "text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="border-t border-border pt-4">
        <SignOutButton className="w-full justify-start px-3 font-normal" />
      </div>
    </nav>
  );
}
