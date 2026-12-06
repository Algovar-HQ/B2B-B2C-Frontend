// coding-standard: maintained
"use client";

import { ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

type ScrollRowProps = {
  /** Names the group for screen readers. */
  label: string;
  /** Name of the arrow. */
  moreLabel: string;
  /** Classes of the row itself, such as its gap. */
  className?: string;
  /** Moves the arrow, such as out of the row on large screens. */
  arrowClassName?: string;
  children: ReactNode;
};

/** Row that scrolls sideways without a bar. While more is hidden at the right, the end fades and a round arrow moves it on. */
export default function ScrollRow({ label, moreLabel, className, arrowClassName, children }: ScrollRowProps) {
  const [atEnd, setAtEnd] = useState(true);
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = row.current;
    if (!items) return;
    const update = () => setAtEnd(items.scrollLeft + items.clientWidth >= items.scrollWidth - 1);
    const observer = new ResizeObserver(update);
    observer.observe(items);
    items.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      items.removeEventListener("scroll", update);
    };
  }, []);

  const scrollOn = () => row.current?.scrollBy({ left: row.current.clientWidth / 2, behavior: "smooth" });

  return (
    <div className="relative min-w-0 flex-1">
      <div
        ref={row}
        role="group"
        aria-label={label}
        className={cn("flex overflow-x-auto scrollbar-none", !atEnd && "mask-r-from-85%", className)}
      >
        {children}
      </div>
      {!atEnd && (
        <Button
          variant="outline"
          aria-label={moreLabel}
          onClick={scrollOn}
          className={cn("absolute top-1/2 right-0 size-8 min-h-0 -translate-y-1/2 rounded-full p-0", arrowClassName)}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </Button>
      )}
    </div>
  );
}
