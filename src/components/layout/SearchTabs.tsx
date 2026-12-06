// coding-standard: maintained
"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { cn, sanitize } from "@/lib/utils";

type SearchTabsProps = {
  tabs: {
    label: string;
    href: string;
    /** Dark note below the tab on hover and focus. Only AI Mode has one; it also gets the sparkle. */
    tip?: { title: string; text: string };
  }[];
};

/** Tabs above the large search. The home page belongs to Products. The first tab stands apart. The open tab is not a link. */
export default function SearchTabs({ tabs }: SearchTabsProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Search tabs"
      className="flex items-center overflow-x-auto px-1 pb-1.5 text-base font-bold scrollbar-none sm:justify-center sm:overflow-visible sm:text-xl lg:text-tab"
    >
      {sanitize(tabs, "array").map((tab, index) => (
        <Fragment key={tab?.href}>
          {index === 1 && <span aria-hidden="true" className="mx-5 h-5 w-px shrink-0 bg-subtle sm:mx-9" />}
          {tab?.href === pathname ? (
            <span
              aria-current="page"
              className={cn(
                "relative shrink-0 text-primary after:absolute after:-bottom-1 after:left-1/2 after:h-1 after:w-15 after:-translate-x-1/2 after:rounded-sm after:bg-primary",
                index > 1 && "ml-5 sm:ml-10",
              )}
            >
              {tab?.label}
            </span>
          ) : (
            <Link
              href={tab?.href}
              aria-describedby={tab?.tip ? "search-tab-tip" : undefined}
              className={cn(
                "group relative shrink-0 text-foreground focus-visible:outline-2 focus-visible:outline-ring",
                index > 1 && "ml-5 sm:ml-10",
              )}
            >
              {tab?.tip ? (
                <>
                  <span className="inline-flex items-start">
                    <span className="group-hover:opacity-80">{tab?.label}</span>
                    <Sparkles aria-hidden="true" className="-ml-0.5 size-4.25 fill-current text-cta" />
                  </span>
                  <span
                    id="search-tab-tip"
                    role="tooltip"
                    className="absolute top-full left-0 z-dropdown mt-3 hidden w-80 rounded-xl bg-foreground px-4 py-3 text-left text-sm leading-4.5 font-normal text-background group-hover:block group-focus-visible:block before:absolute before:-top-2 before:left-5 before:border-x-8 before:border-b-8 before:border-x-transparent before:border-b-foreground"
                  >
                    <span className="block text-base leading-5.5 font-semibold">{tab?.tip?.title}</span>
                    <span className="mt-1 block">{tab?.tip?.text}</span>
                  </span>
                </>
              ) : (
                tab?.label
              )}
            </Link>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
