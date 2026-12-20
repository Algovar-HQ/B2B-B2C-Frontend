// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/product";
import { Button, Title } from "@/components/ui";
import { cn, sanitize } from "@/lib/utils";
import type { Product } from "@/types/product";
import { roundButtonClassName } from "./roundButton";

type ProductCarouselProps = { id?: string; title: string; products?: Product[] };

/** Titled row of product cards without frames that scrolls sideways, with round arrows over the pictures, as on the reference site. */
export default function ProductCarousel({ id, title, products }: ProductCarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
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

  return (
    <section id={id} className={id && "scroll-mt-(--layout-header-height)"}>
      <Title level={2} className="text-xl leading-6.5 font-bold">{title}</Title>
      <div className="relative mt-5">
        <ul
          ref={listRef}
          onScroll={update}
          className="flex snap-x gap-3 overflow-x-auto scroll-smooth scrollbar-none"
        >
          {sanitize(products, "array").map((product) => (
            <li key={product?.id} className="grid w-51 shrink-0 snap-start">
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
