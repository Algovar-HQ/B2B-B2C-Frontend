// coding-standard: maintained
"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { saveRecentSearch } from "@/lib/recentSearches";
import { searchHref } from "@/lib/searchHref";
import { siteData } from "@/lib/site";
import { cn, sanitize } from "@/lib/utils";

/** Popular searches as chips that wrap: in the panel of the empty search field and, `small`, below the large search. */
export default function PopularSearches({ small = false }: { small?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {sanitize(siteData?.search?.popular, "array").map((query) => (
        <li key={query} className="max-w-full">
          <Link
            href={searchHref({ q: query })}
            onClick={() => saveRecentSearch(query)}
            className={cn(
              "group inline-flex max-w-full items-center gap-2 border text-foreground transition-colors duration-fast ease-standard hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              small
                ? "h-8 rounded-full border-border bg-surface px-3 text-sm hover:text-primary-text"
                : "min-h-11 rounded-surface border-menu-deal-border bg-menu-deal px-3 text-suggest",
            )}
          >
            {!small && (
              <Search aria-hidden="true" className="size-4 shrink-0 text-subtle transition-colors duration-fast group-hover:text-primary" />
            )}
            <span className="truncate">{query}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
