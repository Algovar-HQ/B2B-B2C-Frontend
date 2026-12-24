// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export type WorldwideSliderProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

const DRAG_THRESHOLD = 6;

/** Draggable horizontal slider with left/right arrow buttons. */
export default function WorldwideSlider({ label, children, className }: WorldwideSliderProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const dragOrigin = useRef<{ x: number; scrollLeft: number; pointerId: number } | null>(null);
  const didDrag = useRef(false);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);

  const update = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    setAtStart(list.scrollLeft <= 1);
    setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => observer.disconnect();
  }, [update]);

  function move(direction: 1 | -1) {
    const list = listRef.current;
    list?.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: "smooth" });
  }

  function handlePointerDown(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const list = listRef.current;
    if (!list) return;
    dragOrigin.current = {
      x: event.clientX,
      scrollLeft: list.scrollLeft,
      pointerId: event.pointerId,
    };
    didDrag.current = false;
  }

  function handlePointerMove(event: PointerEvent<HTMLUListElement>) {
    const origin = dragOrigin.current;
    const list = listRef.current;
    if (!origin || !list) return;

    const dx = event.clientX - origin.x;
    if (!didDrag.current) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      didDrag.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(origin.pointerId);
    }

    list.scrollLeft = origin.scrollLeft - dx;
  }

  function finishDrag(event: PointerEvent<HTMLUListElement>) {
    const origin = dragOrigin.current;
    if (!origin) return;
    dragOrigin.current = null;
    setDragging(false);

    if (event.currentTarget.hasPointerCapture(origin.pointerId)) {
      event.currentTarget.releasePointerCapture(origin.pointerId);
    }
  }

  function handleClickCapture(event: MouseEvent<HTMLUListElement>) {
    if (!didDrag.current) return;
    event.preventDefault();
    event.stopPropagation();
    didDrag.current = false;
  }

  return (
    <div className={cn("group relative", className)}>
      <ul
        ref={listRef}
        aria-label={label}
        onScroll={update}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className={cn(
          "flex cursor-grab gap-3 overflow-x-auto select-none scrollbar-none active:cursor-grabbing",
          !dragging && "snap-x scroll-smooth",
        )}
      >
        {children}
      </ul>

      {!atStart && (
        <Button
          variant="outline"
          size="icon"
          aria-label={`Previous ${label}`}
          onClick={() => move(-1)}
          className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-full bg-surface/95 shadow-float"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Button>
      )}
      {!atEnd && (
        <Button
          variant="outline"
          size="icon"
          aria-label={`Next ${label}`}
          onClick={() => move(1)}
          className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-full bg-surface/95 shadow-float"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </Button>
      )}
    </div>
  );
}
