// coding-standard: maintained
"use client";

import { ArrowUpToLine, MessageSquareText, ScanSearch } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Pixels scrolled before "back to top" shows. */
const SHOW_TOP_AFTER = 200;

const itemClassName =
  "flex h-10 min-h-0 w-full min-w-10 items-center justify-start gap-2 rounded-xl p-1 text-xs leading-4.5 font-normal text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring";
const iconClassName = "size-7 shrink-0 stroke-[1.5]";
/** Names show while the pointer or the focus is on the bar; screen readers always have them. */
const labelClassName = "sr-only whitespace-nowrap group-focus-within:not-sr-only group-hover:not-sr-only";

/** Shortcuts on the right edge of the window from `lg`: messages, image search and, once scrolled, back to the top. */
export default function SideToolbar() {
  const { label, messages, imageSearch, top } = siteData.toolbar;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SHOW_TOP_AFTER);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <nav
      aria-label={label}
      className="group fixed right-0 bottom-15 z-sticky hidden rounded-l-xl bg-surface px-1.5 py-2 shadow-float lg:block print:hidden"
    >
      <ul className="flex flex-col divide-y divide-border *:py-2 *:first:pt-0 *:last:pb-0">
        <li>
          <Link href={messages.href} className={itemClassName}>
            <MessageSquareText aria-hidden="true" className={iconClassName} />
            <span className={labelClassName}>{messages.label}</span>
          </Link>
        </li>
        <li>
          <Link href={imageSearch.href} className={itemClassName}>
            <ScanSearch aria-hidden="true" className={cn(iconClassName, "text-cta")} />
            <span className={labelClassName}>{imageSearch.label}</span>
          </Link>
        </li>
        {scrolled && (
          <li>
            <Button variant="ghost" onClick={scrollToTop} className={itemClassName}>
              <ArrowUpToLine aria-hidden="true" className={iconClassName} />
              <span className={labelClassName}>{top}</span>
            </Button>
          </li>
        )}
      </ul>
    </nav>
  );
}
