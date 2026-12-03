// coding-standard: maintained
"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Title } from "@/components/ui";
import { cn } from "@/lib/utils";

type ProductSectionsProps = { sections: { label: string; title: string; content: ReactNode }[] };

/** Links to the sections below them, then the sections. */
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
      <nav
        aria-label="Product information"
        className="flex gap-6 overflow-x-auto border-b border-border text-base"
      >
        {sections.map(({ label }, index) => (
          <a
            key={label}
            href={`#${id}-${index}`}
            aria-current={index === activeIndex ? "location" : undefined}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "inline-flex min-h-12 items-center border-b-2 border-transparent text-foreground hover:text-primary-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              index === activeIndex && "border-primary font-semibold",
            )}
          >
            {label}
          </a>
        ))}
      </nav>
      {sections.map(({ title, content }, index) => (
        <section
          key={title}
          id={`${id}-${index}`}
          data-section={sections[index].label}
          className="border-b border-border py-8 last:border-b-0"
        >
          <Title level={2} className="mb-4">{title}</Title>
          {content}
        </section>
      ))}
    </div>
  );
}
