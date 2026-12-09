// coding-standard: maintained
"use client";

import { ArrowUpToLine, MessageSquareText, ScanSearch } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HoverPanel } from "@/components/common";
import { Button, Paragraph, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import { openChat } from "@/stores/chat.store";

/** Pixels scrolled before "back to top" shows. */
const SHOW_TOP_AFTER = 200;

const itemClassName =
  "flex h-10 min-h-0 w-full min-w-10 items-center justify-start gap-2 rounded-xl p-1 text-xs leading-4.5 font-normal text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring";
const iconClassName = "size-7 shrink-0 stroke-[1.5]";
/** Names show while the pointer or the focus is on the bar or its panel is open; screen readers always have them. */
const labelClassName =
  "sr-only whitespace-nowrap group-focus-within:not-sr-only group-hover:not-sr-only group-has-data-[state=open]:not-sr-only";

/** Shortcuts on the right edge of the window from `lg`: messages, image search with its panel and, once scrolled, back to the top. */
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
          {/* Opens the chat window, as on the reference site. */}
          <Button variant="ghost" onClick={() => openChat()} className={itemClassName}>
            <MessageSquareText aria-hidden="true" className={iconClassName} />
            <span className={labelClassName}>{messages.label}</span>
          </Button>
        </li>
        <li className="grid">
          <HoverPanel
            side="left"
            wide
            label={imageSearch.label}
            trigger={
              <span className={itemClassName}>
                <ScanSearch aria-hidden="true" className={cn(iconClassName, "text-cta")} />
                <span className={labelClassName}>{imageSearch.label}</span>
              </span>
            }
          >
            <div className="-m-5 rounded-popup bg-(image:--surface-landing) p-5">
              <Title level={1} as="p" className="flex items-center gap-2 leading-7 font-bold">
                <ScanSearch aria-hidden="true" className="size-7 text-cta" />
                {imageSearch.label}
              </Title>
              <Paragraph className="mt-2 leading-5.25">{imageSearch.text}</Paragraph>
              <Button asChild variant="cta" size="md" className="mt-4 text-base font-bold">
                <Link href={imageSearch.href}>{imageSearch.cta}</Link>
              </Button>
            </div>
          </HoverPanel>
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
