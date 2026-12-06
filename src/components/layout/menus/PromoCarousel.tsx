// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, Paragraph, Title } from "@/components/ui";
import { cn } from "@/lib/utils";

type Slide = { title: string; text: string; cta: { label: string; href: string }; image: string };

const SLIDE_SECONDS = 5;

/** Banner of a menu panel: slides that move on by themselves, arrows on hover and dots below. */
export default function PromoCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), SLIDE_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const move = (step: number) => setIndex((current) => (current + step + slides.length) % slides.length);
  const arrowClassName =
    "absolute top-1/2 size-10 -translate-y-1/2 rounded-full bg-surface/90 opacity-0 group-hover:opacity-100 focus-visible:opacity-100";

  return (
    <div
      aria-roledescription="carousel"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="group relative min-w-0 flex-1 overflow-hidden rounded-menu-media bg-(image:--surface-landing)"
    >
      <ul
        className="flex h-full transition-transform duration-slow ease-standard"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, slideIndex) => (
          <li
            key={slide.title}
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${slides.length}`}
            inert={slideIndex !== index}
            className="relative flex h-full w-full shrink-0 flex-col justify-center gap-3 p-5"
          >
            <Image src={slide.image} alt="" fill sizes="480px" className="object-contain object-right p-6 pl-48" />
            <Title level={1} as="p" className="relative max-w-56 leading-8.5 font-bold">
              <span className="text-tab">{slide.title}</span>
            </Title>
            <Paragraph className="relative max-w-56 text-base leading-5.5">{slide.text}</Paragraph>
            <Link
              href={slide.cta.href}
              className="relative inline-flex min-h-9 items-center self-start rounded-full bg-menu-sell-action px-5 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
            >
              {slide.cta.label}
            </Link>
          </li>
        ))}
      </ul>
      <Button variant="ghost" size="icon" aria-label="Previous slide" onClick={() => move(-1)} className={cn(arrowClassName, "left-3")}>
        <ChevronLeft aria-hidden="true" className="size-5" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Next slide" onClick={() => move(1)} className={cn(arrowClassName, "right-3")}>
        <ChevronRight aria-hidden="true" className="size-5" />
      </Button>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
        {slides.map((slide, slideIndex) => (
          <Button
            key={slide.title}
            variant="ghost"
            aria-label={`Show slide ${slideIndex + 1}`}
            aria-current={slideIndex === index}
            onClick={() => setIndex(slideIndex)}
            className={cn(
              "h-2 min-h-0 rounded-full p-0 hover:bg-foreground/50",
              slideIndex === index ? "w-4 bg-foreground" : "w-2 bg-foreground/25",
            )}
          />
        ))}
      </div>
    </div>
  );
}
