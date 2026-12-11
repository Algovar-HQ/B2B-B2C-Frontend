// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { useLoop } from "@/hooks/use-loop";
import { useSwipe } from "@/hooks/use-swipe";
import { cn } from "@/lib/utils";

type CarouselProps = {
  /** One slide per child; each fills the carousel. */
  children: ReactNode;
  /** Size, corners and background. */
  className?: string;
  /** The slides stay light in the dark theme too: dark dots, closer to the edge. */
  lightSlides?: boolean;
  /** The banner of a header panel: 40px arrows and white dots over the picture. */
  menu?: boolean;
};

const SLIDE_SECONDS = 5;

/** Round arrow buttons, shown on hover and always on a touch screen; the caller sets the size and the side. */
export const carouselArrowClassName =
  "absolute top-1/2 -translate-y-1/2 rounded-full bg-surface opacity-0 shadow-float group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100";

/** Banner whose slides move on by themselves without an end, with arrows on hover, dots below and swipe on touch. */
export default function Carousel({ children, className, lightSlides, menu }: CarouselProps) {
  const slides = Children.toArray(children);
  const { slots, index, current, moving, move, show, settle } = useLoop(slides.length, 1);
  const swipe = useSwipe(move);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => move(1), SLIDE_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [paused, slides.length, move]);

  return (
    <div
      aria-roledescription="carousel"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn("group relative overflow-hidden", className)}
    >
      <ul
        {...swipe}
        onTransitionEnd={settle}
        className={cn("flex h-full", moving && "transition-transform duration-slide ease-standard")}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slots.map((item, slot) => (
          <li
            key={slot}
            aria-roledescription="slide"
            aria-label={`${item + 1} of ${slides.length}`}
            inert={slot !== index}
            className="h-full w-full shrink-0"
          >
            {slides[item]}
          </li>
        ))}
      </ul>
      <Button variant="ghost" size="icon" aria-label="Previous slide" onClick={() => move(-1)} className={cn(carouselArrowClassName, menu ? "left-3 size-10" : "left-3.5 size-12")}>
        <ChevronLeft aria-hidden="true" className={menu ? "size-5" : "size-6"} />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Next slide" onClick={() => move(1)} className={cn(carouselArrowClassName, menu ? "right-3 size-10" : "right-3.5 size-12")}>
        <ChevronRight aria-hidden="true" className={menu ? "size-5" : "size-6"} />
      </Button>
      <div className={cn("absolute inset-x-0 flex justify-center", lightSlides ? "bottom-2.5 gap-1" : menu ? "bottom-5 gap-1.5" : "bottom-4 gap-1.5")}>
        {slides.map((_, slideIndex) => (
          <Button
            key={slideIndex}
            variant="ghost"
            aria-label={`Show slide ${slideIndex + 1}`}
            aria-current={slideIndex === current}
            onClick={() => show(slideIndex)}
            className={cn(
              "h-2 min-h-0 w-2 rounded-full p-0",
              lightSlides
                ? "bg-media-foreground/25 hover:bg-media-foreground/50"
                : menu
                  ? "bg-surface/50 hover:bg-surface/80"
                  : "bg-foreground/25 hover:bg-foreground/50",
              slideIndex === current && (lightSlides ? "w-4 bg-media-foreground" : menu ? "w-4 bg-surface" : "w-4 bg-foreground"),
            )}
          />
        ))}
      </div>
    </div>
  );
}
