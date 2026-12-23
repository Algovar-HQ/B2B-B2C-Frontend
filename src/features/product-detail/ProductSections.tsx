// coding-standard: maintained
"use client";

import { ChevronDown } from "lucide-react";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button, Title } from "@/components/ui";
import { cn } from "@/lib/utils";

type ProductSection = {
  label: string;
  title: string;
  action?: ReactNode;
  content: ReactNode;
  /** Collapses tall sections to a default max height with a View more / View less toggle. */
  collapsible?: boolean;
};

type ProductSectionsProps = {
  /** `action` sits at the right of the title, such as a report link. */
  sections: ProductSection[];
};

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function collapsedLimitPx() {
  const rootFontSize = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
  const rem = window.matchMedia("(min-width: 64rem)").matches
    ? 37.5
    : window.matchMedia("(min-width: 40rem)").matches
      ? 32.5
      : 25;
  return rem * rootFontSize;
}

function CollapsibleContent({
  children,
  shouldScrollOnCollapse,
  onCollapse,
}: {
  children: ReactNode;
  shouldScrollOnCollapse: () => boolean;
  onCollapse: () => void;
}) {
  const contentId = useId();
  const innerRef = useRef<HTMLDivElement>(null);
  const scrollPending = useRef(false);
  const onCollapseRef = useRef(onCollapse);
  const [expanded, setExpanded] = useState(false);
  const [instant, setInstant] = useState(false);
  const [fullHeight, setFullHeight] = useState<number>();

  useEffect(() => {
    onCollapseRef.current = onCollapse;
  });

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;

    const measure = () => {
      const height = inner.offsetHeight;
      const next = height > collapsedLimitPx() + 2 ? height : undefined;
      setFullHeight((prev) => (prev === next ? prev : next));
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useLayoutEffect(() => {
    if (expanded || !scrollPending.current) return;
    scrollPending.current = false;
    onCollapseRef.current();
  }, [expanded]);

  const overflows = fullHeight !== undefined;

  function toggle() {
    const next = !expanded;
    if (!next && shouldScrollOnCollapse()) {
      scrollPending.current = true;
      setInstant(true);
    } else {
      setInstant(false);
    }
    setExpanded(next);
  }

  return (
    <div>
      <div
        id={contentId}
        style={{ maxHeight: expanded && fullHeight ? fullHeight : undefined }}
        className={cn(
          "relative overflow-hidden",
          overflows && !instant && "transition-[max-height] duration-base ease-out",
          !expanded && "max-h-100 sm:max-h-130 lg:max-h-150",
        )}
      >
        <div ref={innerRef}>{children}</div>
        {overflows && (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-background via-background/80 to-transparent",
              !instant && "transition-opacity duration-base ease-out",
              expanded ? "opacity-0" : "opacity-100",
            )}
          />
        )}
      </div>
      {overflows && (
        <div className="mt-6 flex justify-center">
          <Button
            variant="outline"
            aria-expanded={expanded}
            aria-controls={contentId}
            onClick={toggle}
            className="h-12 w-full max-w-91 rounded-full border-foreground text-base font-medium"
          >
            {expanded ? "View less" : "View more"}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-4 transition-transform duration-fast", expanded && "rotate-180")}
            />
          </Button>
        </div>
      )}
    </div>
  );
}

/** Links to the sections below them, as the tabs of the reference site (the current one bold with a dark line), then the sections. */
export default function ProductSections({ sections }: ProductSectionsProps) {
  // Not the label: Next.js keeps the previous product hidden in the DOM, so ids could repeat.
  const id = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const lockedUntil = useRef(0);

  useEffect(() => {
    const elements = sectionRefs.current.filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockedUntil.current) return;
        const entry = entries.findLast(({ isIntersecting }) => isIntersecting);
        if (!entry) return;
        const index = elements.indexOf(entry.target as HTMLElement);
        if (index !== -1) setActiveIndex(index);
      },
      // A section is the current one while it crosses the part just below the sticky header and tab bar.
      { rootMargin: "-18% 0px -55% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sections.length]);

  useEffect(() => {
    const nav = navRef.current;
    const tab = nav?.children[activeIndex] as HTMLElement | undefined;
    if (!nav || !tab || nav.scrollWidth <= nav.clientWidth) return;
    const left = tab.offsetLeft;
    const right = left + tab.offsetWidth;
    if (left < nav.scrollLeft || right > nav.scrollLeft + nav.clientWidth) {
      const targetLeft = left - (nav.clientWidth - tab.offsetWidth) / 2;
      nav.scrollTo({ left: Math.max(0, targetLeft), behavior: scrollBehavior() });
    }
  }, [activeIndex]);

  const scrollToSection = useCallback((index: number) => {
    const behavior = scrollBehavior();
    setActiveIndex(index);
    lockedUntil.current = Date.now() + (behavior === "smooth" ? 700 : 100);
    sectionRefs.current[index]?.scrollIntoView({ behavior, block: "start" });
  }, []);

  function isSectionAboveNav(index: number) {
    const section = sectionRefs.current[index];
    if (!section) return false;
    const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 0;
    return section.getBoundingClientRect().top < navBottom;
  }

  return (
    <div>
      {/* Stays in view below the header; `z-dropdown` keeps it under the header and its panels. */}
      <nav
        ref={navRef}
        aria-label="Product information"
        className="sticky top-0 z-dropdown flex gap-5 overflow-x-auto border-b border-border bg-background text-base scrollbar-none sm:gap-8 lg:top-(--layout-header-bar)"
      >
        {sections.map(({ label }, index) => (
          <a
            key={label}
            href={`#${id}-${index}`}
            aria-current={index === activeIndex ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              scrollToSection(index);
            }}
            className={cn(
              "inline-flex h-17 shrink-0 items-center border-b-4 border-transparent text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              index === activeIndex && "border-foreground font-bold",
            )}
          >
            {label}
          </a>
        ))}
      </nav>
      {sections.map(({ title, action, content, collapsible }, index) => (
        <section
          key={title}
          ref={(element) => {
            sectionRefs.current[index] = element;
          }}
          id={`${id}-${index}`}
          data-section={sections[index].label}
          // Below the 68px tab row; from `lg` the page already keeps the header's height free.
          className="scroll-mt-17 border-b border-border py-8 last:border-b-0"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <Title level={2} className="leading-7 font-bold">{title}</Title>
            {action}
          </div>
          {collapsible ? (
            <CollapsibleContent
              shouldScrollOnCollapse={() => isSectionAboveNav(index)}
              onCollapse={() => scrollToSection(index)}
            >
              {content}
            </CollapsibleContent>
          ) : (
            content
          )}
        </section>
      ))}
    </div>
  );
}
