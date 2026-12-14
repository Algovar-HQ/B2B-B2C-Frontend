// coding-standard: maintained
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Title } from "@/components/ui";
import { accountNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import SignOutButton from "./SignOutButton";

/** Side menu of the customer area. Wrap in `<Suspense>`: the path can be unknown while prerendering. */
export default function AccountNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="flex flex-col">
      {accountNavigation.map(({ title, items }, index) => (
        <section key={title} className={cn(index > 0 && "mt-6 border-t border-border pt-5")}>
          <Title level={4} as="h2" className="mb-2 px-3">{title}</Title>
          <ul className="flex flex-col gap-1">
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
        </section>
      ))}
      <div className="mt-6 border-t border-border pt-4">
        <SignOutButton className="w-full px-3" />
      </div>
    </nav>
  );
}
