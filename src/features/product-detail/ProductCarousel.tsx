// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { ProductCard } from "@/components/product";
import { Button } from "@/components/ui";
import type { Product } from "@/types/product";

type ProductCarouselProps = { title: string; products: Product[] };

/** Titled row of product cards that scrolls sideways. */
export default function ProductCarousel({ title, products }: ProductCarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState<"start" | "end" | undefined>("start");

  function move(direction: 1 | -1) {
    const list = listRef.current;
    list?.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous products"
            disabled={edge === "start"}
            onClick={() => move(-1)}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next products"
            disabled={edge === "end"}
            onClick={() => move(1)}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </Button>
        </div>
      </div>
      <ul
        ref={listRef}
        onScroll={({ currentTarget: { scrollLeft, clientWidth, scrollWidth } }) => {
          setEdge(
            scrollLeft <= 0 ? "start" : scrollLeft + clientWidth >= scrollWidth - 1 ? "end" : undefined,
          );
        }}
        className="flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:none]"
      >
        {products.map((product) => (
          <li key={product.id} className="grid w-48 shrink-0 snap-start">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
