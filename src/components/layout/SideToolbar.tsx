// coding-standard: maintained
"use client";

import { ArrowUpToLine, MessageSquareText, ScanSearch } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HoverPanel, Tooltip } from "@/components/common";
import { Button, Paragraph, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import { openChat } from "@/stores/chat.store";

/** Pixels scrolled before "back to top" shows. */
const SHOW_TOP_AFTER = 200;

const itemClassName =
  "flex h-10 min-h-0 w-full min-w-10 items-center justify-start gap-0 rounded-xl p-1 text-xs leading-4.5 font-normal text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring";
const iconClassName = "size-7 shrink-0 stroke-[1.5]";

/**
 * Name of an item. Its column opens while the pointer or the focus is on the bar or its panel is open, so the bar widens
 * smoothly to the left; screen readers always have it.
 */
function ItemName({ children }: { children: string }) {
  return (
    <span className="grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] duration-slow ease-standard group-focus-within:grid-cols-[1fr] group-focus-within:opacity-100 group-hover:grid-cols-[1fr] group-hover:opacity-100 group-has-data-[state=open]:grid-cols-[1fr] group-has-data-[state=open]:opacity-100">
      <span className="min-w-0 overflow-hidden pl-2 whitespace-nowrap">{children}</span>
    </span>
  );
}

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
      className="group fixed right-0 bottom-15 z-sticky hidden enter-from-right rounded-l-xl bg-surface px-1.5 py-2 shadow-float lg:block print:hidden"
    >
      <ul className="flex flex-col">
        <li className="pb-2">
          {/* Opens the chat window, as on the reference site. */}
          <Button variant="ghost" onClick={() => openChat()} className={itemClassName}>
            <MessageSquareText aria-hidden="true" className={iconClassName} />
            <ItemName>{messages.label}</ItemName>
          </Button>
        </li>
        <li className={cn("grid border-t border-border pt-2 transition-[padding] duration-slow ease-standard", scrolled && "pb-2")}>
          <HoverPanel
            side="left"
            wide
            label={imageSearch.label}
            trigger={
              <span className={itemClassName}>
                <ScanSearch aria-hidden="true" className={cn(iconClassName, "text-cta")} />
                <ItemName>{imageSearch.label}</ItemName>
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
        {/* Its row opens and closes smoothly instead of moving the bar at once; hidden, it is out of the tab order. */}
        <li
          className={cn(
            "grid transition-all duration-slow ease-standard",
            scrolled ? "visible grid-rows-[1fr] border-t border-border pt-2 opacity-100" : "invisible grid-rows-[0fr] opacity-0",
          )}
        >
          {/* The padding keeps the focus ring inside the clipped row. */}
          <div className="-m-0.5 min-h-0 overflow-hidden p-0.5">
            <Button variant="ghost" onClick={scrollToTop} className={itemClassName}>
              <ArrowUpToLine aria-hidden="true" className={iconClassName} />
              <ItemName>{top}</ItemName>
            </Button>
          </div>
        </li>
      </ul>
    </nav>
  );
}
