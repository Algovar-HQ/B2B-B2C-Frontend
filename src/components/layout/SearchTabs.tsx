// coding-standard: maintained
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

type SearchTabsProps = { tabs: { label: string; href: string }[] };

/** Tabs above the large search. The home page belongs to Products. The first tab stands apart. */
export default function SearchTabs({ tabs }: SearchTabsProps) {
  const pathname = usePathname();
  const activeHref = pathname === "/" ? "/search" : pathname;

  return (
    <nav
      aria-label="Search tabs"
      className="flex items-center overflow-x-auto px-1 pb-1.5 text-base font-bold sm:justify-center sm:text-tab"
    >
      {tabs.map(({ label, href }, index) => (
        <Fragment key={href}>
          {index === 1 && <span aria-hidden="true" className="mx-5 h-5 w-px shrink-0 bg-subtle sm:mx-9" />}
          <Link
            href={href}
            aria-current={href === activeHref ? "true" : undefined}
            className={cn(
              "relative shrink-0 focus-visible:outline-2 focus-visible:outline-ring",
              index > 1 && "ml-5 sm:ml-10",
              href === activeHref
                ? "text-primary after:absolute after:-bottom-1 after:left-1/2 after:h-1 after:w-15 after:-translate-x-1/2 after:rounded-sm after:bg-primary"
                : "text-foreground hover:text-primary",
            )}
          >
            {label}
          </Link>
        </Fragment>
      ))}
    </nav>
  );
}
