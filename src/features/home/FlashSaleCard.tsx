// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useEffect, useState, type ReactNode } from "react";
import { Button, Title } from "@/components/ui";
import { useLoop } from "@/hooks/use-loop";
import { useSwipe } from "@/hooks/use-swipe";
import { cn } from "@/lib/utils";

type FlashSaleCardProps = {
  title: ReactNode;
  /** One page per child. */
  children: ReactNode;
  /** Advance pages automatically after a delay, pausing on hover or focus. */
  autoPlay?: boolean;
};

const SLIDE_SECONDS = 5;

/** Card of the flash sale: its arrows sit beside the title and turn the pages without an end; so does a swipe. */
export default function FlashSaleCard({ title, children, autoPlay = false }: FlashSaleCardProps) {
  const pages = Children.toArray(children);
  const { slots, index, moving, move, settle } = useLoop(pages.length, 1);
  const [paused, setPaused] = useState(false);

  const turn = (direction: 1 | -1) => {
    if (pages.length > 1) move(direction);
  };
  const swipe = useSwipe(turn);

  useEffect(() => {
    if (!autoPlay || paused || moving || pages.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setTimeout(() => move(1), SLIDE_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [autoPlay, paused, moving, pages.length, move]);

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex min-w-0 flex-col rounded-xl border border-border bg-surface py-3"
    >
      <div className="flex min-h-9 items-center gap-2 px-4">
        <Title level={3} className="flex min-w-0 flex-1 items-center gap-2">{title}</Title>
        {pages.length > 1 && (
          <>
            <Button variant="outline" size="icon-sm" aria-label="Previous products" onClick={() => turn(-1)} className="rounded-full">
              <ChevronLeft aria-hidden="true" className="size-4" />
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Next products" onClick={() => turn(1)} className="rounded-full">
              <ChevronRight aria-hidden="true" className="size-4" />
            </Button>
          </>
        )}
      </div>
      <div className="mt-3 flex-1 overflow-hidden">
        <div
          {...swipe}
          onTransitionEnd={settle}
          className={cn("flex h-full", moving && "transition-transform duration-slide ease-standard")}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slots.map((page, slot) => (
            <div key={slot} inert={slot !== index} className="w-full shrink-0 px-4">
              {pages[page]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
