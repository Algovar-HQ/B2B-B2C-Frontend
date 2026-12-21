// coding-standard: maintained
"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Title } from "@/components/ui";
import { cn } from "@/lib/utils";

type ProductSectionsProps = {
  /** `action` sits at the right of the title, such as a report link. */
  sections: { label: string; title: string; action?: ReactNode; content: ReactNode }[];
};

/** Links to the sections below them, as the tabs of the reference site (the current one bold with a dark line), then the sections. */
export default function ProductSections({ sections }: ProductSectionsProps) {
  // Not the label: Next.js keeps the previous product hidden in the DOM, so ids could repeat.
  const id = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [...(container.current?.querySelectorAll("[data-section]") ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.findLast(({ isIntersecting }) => isIntersecting);
        if (entry) setActiveIndex(elements.indexOf(entry.target));
      },
      // A section is the current one while it crosses the part just below the sticky header.
      { rootMargin: "-20% 0px -70% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      {/* Stays in view below the header; `z-dropdown` keeps it under the header and its panels. */}
      <nav
        aria-label="Product information"
        className="sticky top-0 z-dropdown flex gap-8 overflow-x-auto border-b border-border bg-background text-base scrollbar-none lg:top-(--layout-header-bar)"
      >
        {sections.map(({ label }, index) => (
          <a
            key={label}
            href={`#${id}-${index}`}
            aria-current={index === activeIndex ? "location" : undefined}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "inline-flex h-17 shrink-0 items-center border-b-4 border-transparent text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              index === activeIndex && "border-foreground font-bold",
            )}
          >
            {label}
          </a>
        ))}
      </nav>
      {sections.map(({ title, action, content }, index) => (
        <section
          key={title}
          id={`${id}-${index}`}
          data-section={sections[index].label}
          // Below the 68px tab row; from `lg` the page already keeps the header's height free.
          className="scroll-mt-17 border-b border-border py-8 last:border-b-0"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <Title level={2} className="leading-7 font-bold">{title}</Title>
            {action}
          </div>
          {content}
        </section>
      ))}
    </div>
  );
}
