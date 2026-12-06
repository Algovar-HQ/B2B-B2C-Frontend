// coding-standard: maintained
"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { ScrollRow } from "@/components/common";
import { Button } from "@/components/ui";
import { cn, sanitize } from "@/lib/utils";

type CategoryTabsProps = {
  label: string;
  moreLabel: string;
  viewMoreLabel: string;
  items: { label: string; href: string; active: boolean }[];
};

/** Category tabs of the supplier list; View more opens every category below them, four a row. */
export default function CategoryTabs({ label, moreLabel, viewMoreLabel, items }: CategoryTabsProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-border">
      <div className="flex items-center gap-3 px-5">
        <ScrollRow label={label} moreLabel={moreLabel}>
          {sanitize(items, "array").map(({ label: itemLabel, href, active }) => (
            <Link
              key={href}
              href={href}
              aria-current={active ? "true" : undefined}
              className={cn(
                "relative flex h-15.5 shrink-0 items-center px-5 text-base whitespace-nowrap first:pl-0 focus-visible:outline-2 focus-visible:outline-ring",
                active && "font-bold after:absolute after:inset-x-5 after:bottom-0 after:h-0.75 after:bg-foreground first:after:left-0",
              )}
            >
              {itemLabel}
            </Link>
          ))}
        </ScrollRow>
        <Button
          variant="outline"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
          className="h-9.5 min-h-0 shrink-0 gap-1 rounded-full px-4 text-base font-normal max-sm:px-2.5"
        >
          {/* Only the arrow on a phone, so the tabs keep the room. */}
          <span className="max-sm:sr-only">{viewMoreLabel}</span>
          <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-fast", open && "rotate-180")} />
        </Button>
      </div>
      <ul id={panelId} hidden={!open} className="grid grid-cols-2 gap-x-6 border-t border-border px-5 py-4 sm:grid-cols-4">
        {sanitize(items, "array").map(({ label: itemLabel, href, active }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "block py-2 text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring",
                active && "font-bold text-foreground",
              )}
            >
              {itemLabel}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
