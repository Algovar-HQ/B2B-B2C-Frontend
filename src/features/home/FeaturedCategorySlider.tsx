// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export type FeaturedCategorySlideTab = {
  label: string;
  slides: ReactNode[];
};

export type FeaturedCategorySliderProps = {
  tabs: FeaturedCategorySlideTab[];
};

const MIN_DRAG_DISTANCE = 40;
const DRAG_THRESHOLD = 6;

/** Interactive category tabs and draggable full-width product grid slider. */
export default function FeaturedCategorySlider({ tabs }: FeaturedCategorySliderProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [page, setPage] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const dragOrigin = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const didDrag = useRef(false);

  const slides = tabs[activeTab]?.slides ?? [];
  const total = slides.length;

  const move = (step: number) => {
    if (total < 2) return;
    setPage((prev) => (prev + step + total) % total);
  };

  const selectTab = (index: number) => {
    setActiveTab(index);
    setPage(0);
    setDragOffset(0);
  };

  const handlePointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (total < 2 || event.button !== 0) return;
    dragOrigin.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
    didDrag.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const origin = dragOrigin.current;
    if (!origin) return;

    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;

    if (!didDrag.current) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        dragOrigin.current = null;
        return;
      }
      didDrag.current = true;
      event.currentTarget.setPointerCapture(origin.pointerId);
    }

    setDragOffset(dx);
  };

  const finishDrag = (event: PointerEvent<HTMLUListElement>) => {
    const origin = dragOrigin.current;
    if (!origin) return;

    const dx = event.clientX - origin.x;
    dragOrigin.current = null;

    if (event.currentTarget.hasPointerCapture(origin.pointerId)) {
      event.currentTarget.releasePointerCapture(origin.pointerId);
    }

    setDragOffset(0);
    if (didDrag.current && Math.abs(dx) >= MIN_DRAG_DISTANCE) {
      move(dx < 0 ? 1 : -1);
    }
  };

  const handleClickCapture = (event: MouseEvent<HTMLUListElement>) => {
    if (!didDrag.current) return;
    event.preventDefault();
    event.stopPropagation();
    didDrag.current = false;
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Featured categories" className="flex flex-wrap items-center gap-2">
          {tabs.map((tab, index) => {
            const active = index === activeTab;
            return (
              <Button
                key={tab.label}
                role="tab"
                aria-selected={active}
                variant={active ? "default" : "outline"}
                size="sm"
                onClick={() => selectTab(index)}
                className="rounded-full"
              >
                {tab.label}
              </Button>
            );
          })}
        </div>

        {total > 1 && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Previous products"
              onClick={() => move(-1)}
              className="rounded-full"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Next products"
              onClick={() => move(1)}
              className="rounded-full"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        )}
      </div>

      <div aria-roledescription="carousel" className="mt-4 overflow-hidden">
        <ul
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={handleClickCapture}
          onDragStart={(event) => event.preventDefault()}
          className={cn(
            "flex touch-pan-y select-none",
            total > 1 && "cursor-grab active:cursor-grabbing",
            dragOffset === 0 && "transition-transform duration-slide ease-standard",
          )}
          style={{ transform: `translateX(calc(-${page * 100}% + ${dragOffset}px))` }}
        >
          {slides.map((slide, index) => (
            <li
              key={`${activeTab}-${index}`}
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${total}`}
              inert={index !== page}
              className="w-full shrink-0"
            >
              {slide}
            </li>
          ))}
        </ul>
      </div>

      {total > 1 && (
        <div className="mt-4 flex justify-center gap-1.5">
          {slides.map((_, index) => (
            <Button
              key={index}
              variant="ghost"
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === page}
              onClick={() => setPage(index)}
              className={cn(
                "h-2 min-h-0 w-2 rounded-full bg-foreground/25 p-0 hover:bg-foreground/50",
                index === page && "w-4 bg-primary hover:bg-primary",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
