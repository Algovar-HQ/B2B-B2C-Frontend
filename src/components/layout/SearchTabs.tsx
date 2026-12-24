// coding-standard: maintained
"use client";

import { BorderBeam } from "border-beam";
import { Factory, Globe, Package, Sparkles, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef } from "react";
import { cn, sanitize } from "@/lib/utils";

type SearchTab = {
  label: string;
  href: string;
  /** Dark note below the tab on hover and focus. Only AI Mode has one. */
  tip?: { title: string; text: string };
};

type SearchTabsProps = { tabs: SearchTab[] };

const AI_MODE_HREF = "/ai-mode";

const tabIcons: Record<string, LucideIcon> = {
  "/": Package,
  [AI_MODE_HREF]: Sparkles,
  "/manufacturers": Factory,
  "/worldwide": Globe,
};

const tabClassName =
  "relative inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full px-2 text-xs whitespace-nowrap transition-colors duration-fast ease-standard md:min-h-10 md:gap-2 md:px-4 md:text-sm";

/**
 * Tabs above the large search, in one white bar with a border. The home page belongs to Products. The open tab has a light blue fill and is not a link;
 * AI Mode, marked with a sparkle icon, is glossy glass over the search gradient, a sheen sweeping across it, with a divider after it.
 * On a phone the tabs sit in a two-column grid so all four stay visible.
 */
export default function SearchTabs({ tabs }: SearchTabsProps) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // Sideways only: `scrollIntoView` could also move the page, as after going back to a scrolled page.
  useEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>("[aria-current=page]");
    if (!nav || !current) return;
    const inset = parseFloat(getComputedStyle(nav).paddingLeft);
    const navBox = nav.getBoundingClientRect();
    const box = current.getBoundingClientRect();
    if (box.left < navBox.left + inset) nav.scrollLeft -= navBox.left + inset - box.left;
    else if (box.right > navBox.right - inset) nav.scrollLeft += box.right - navBox.right + inset;
  }, [pathname]);

  return (
    // Above the search box, so the note of AI Mode covers it. On a phone the padding keeps the focus rings inside the scroll box.
    <nav
      ref={navRef}
      aria-label="Search tabs"
      className="relative z-dropdown -mx-6 -my-3 flex overflow-x-auto px-6 py-3 scrollbar-none md:mx-0 md:my-0 md:justify-center md:overflow-visible md:p-0"
    >
      <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-border-strong bg-surface p-1 md:flex md:w-auto md:flex-nowrap md:rounded-full">
        {sanitize(tabs, "array").map((tab, index) => {
          const Icon = tab?.href ? tabIcons[tab.href] : undefined;
          const current = tab?.href === pathname;
          const aiMode = tab?.href === AI_MODE_HREF;
          const className = cn(
            tabClassName,
            current
              ? "bg-primary font-bold text-primary-foreground shadow-xs"
              : "font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            !current &&
              (aiMode
                ? "border border-primary/20 bg-surface font-semibold text-primary-text hover:bg-primary/5"
                : "text-foreground hover:bg-muted"),
          );
          const label = (
            <>
              {Icon ? <Icon aria-hidden="true" className={cn("size-4 shrink-0 md:size-4.5", aiMode && "fill-current")} /> : null}
              {tab?.label}
            </>
          );

          const linkElement = (
            <Link
              href={tab?.href ?? "/"}
              aria-describedby={tab?.tip ? "search-tab-tip" : undefined}
              className={cn(className, "group", aiMode && "w-full justify-center md:w-auto")}
            >
              {label}
              {tab?.tip ? (
                <span
                  id="search-tab-tip"
                  role="tooltip"
                  className="absolute top-full left-0 z-dropdown mt-3 hidden w-80 max-w-[calc(100vw-3rem)] rounded-xl bg-foreground px-4 py-3 text-left text-sm leading-4.5 font-normal whitespace-normal text-background group-hover:block group-focus-visible:block before:absolute before:-top-2 before:left-5 before:border-x-8 before:border-b-8 before:border-x-transparent before:border-b-foreground"
                >
                  <span className="block text-base leading-5.5 font-semibold">{tab.tip.title}</span>
                  <span className="mt-1 block">{tab.tip.text}</span>
                </span>
              ) : null}
            </Link>
          );

          return (
            <Fragment key={tab?.href}>
              {index === 1 && <span aria-hidden="true" className="mx-1 hidden h-6 w-0.5 shrink-0 self-center rounded-xs line-flow md:block" />}
              {current ? (
                <span aria-current="page" className={className}>
                  {label}
                </span>
              ) : aiMode ? (
                <BorderBeam
                  size="line"
                  colorVariant="colorful"
                  theme="dark"
                  borderRadius={9999}
                  brightness={1.8}
                  saturation={1.6}
                  glowSize={1.3}
                  className="inline-flex"
                >
                  {linkElement}
                </BorderBeam>
              ) : (
                linkElement
              )}
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
}
