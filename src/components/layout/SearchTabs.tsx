// coding-standard: maintained
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type SearchTabsProps = { tabs: { label: string; href: string }[] };

/** Tabs above the large search. The home page belongs to Products. */
export default function SearchTabs({ tabs }: SearchTabsProps) {
  const pathname = usePathname();
  const activeHref = pathname === "/" ? "/search" : pathname;

  return (
    <nav
      aria-label="Search tabs"
      className="flex items-center gap-5 overflow-x-auto p-1 text-base font-semibold sm:justify-center sm:gap-6 sm:text-2xl"
    >
      {tabs.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === activeHref ? "true" : undefined}
          className={cn(
            "shrink-0 focus-visible:outline-2 focus-visible:outline-ring",
            href === activeHref
              ? "border-b-2 border-primary pb-1 text-primary-text"
              : "text-foreground hover:text-primary-text",
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
