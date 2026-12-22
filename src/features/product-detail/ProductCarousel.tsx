// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { ProductCard } from "@/components/product";
import { Button, Title } from "@/components/ui";
import { cn, sanitize } from "@/lib/utils";
import type { Product } from "@/types/product";
import { roundButtonClassName } from "./roundButton";

type ProductCarouselProps = { id?: string; title: string; products?: Product[] };

const DRAG_THRESHOLD = 6;

/** Titled row of product cards without frames that scrolls sideways, with drag and round arrows over the pictures. */
export default function ProductCarousel({ id, title, products }: ProductCarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const dragOrigin = useRef<{ x: number; scrollLeft: number; pointerId: number } | null>(null);
  const didDrag = useRef(false);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Halfway down the 204px square pictures.
  const arrowClassName = cn(roundButtonClassName, "absolute top-25.5 z-10 -translate-y-1/2");

  const update = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    setAtStart(list.scrollLeft <= 1);
    setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
  }, []);

  // Also when the row is first measured or products change: a row that fits shows no arrows.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => observer.disconnect();
  }, [update, products?.length]);

  function move(direction: 1 | -1) {
    const list = listRef.current;
    list?.scrollBy({ left: direction * list.clientWidth * 0.8 });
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
    <section id={id} className={id && "scroll-mt-(--layout-header-height)"}>
      <Title level={2} className="text-xl leading-6.5 font-bold">{title}</Title>
      <div className="relative mt-5">
        <ul
          ref={listRef}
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
          {sanitize(products, "array").map((product) => (
            <li key={product?.id} className="grid w-51 shrink-0 snap-start *:border-0 *:bg-transparent *:p-0">
              <ProductCard product={product} compact />
            </li>
          ))}
        </ul>
        {!atStart && (
          <Button variant="outline" aria-label="Previous products" onClick={() => move(-1)} className={cn(arrowClassName, "left-3")}>
            <ChevronLeft aria-hidden="true" className="size-4" />
          </Button>
        )}
        {!atEnd && (
          <Button variant="outline" aria-label="Next products" onClick={() => move(1)} className={cn(arrowClassName, "right-3")}>
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>
        )}
      </div>
    </section>
  );
}
