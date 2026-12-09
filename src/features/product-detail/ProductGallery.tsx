// coding-standard: maintained
"use client";

import { ChevronDown, ChevronLeft, ChevronRight, ScanSearch } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { useWatch } from "react-hook-form";
import { Tooltip } from "@/components/common";
import { Button } from "@/components/ui";
import { similarHref } from "@/lib/searchHref";
import { cn, sanitize } from "@/lib/utils";
import type { AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";
import { roundButtonClassName } from "./roundButton";

type ProductGalleryProps = Pick<ProductDetail, "images" | "slug"> & {
  /** More round buttons on the large image, such as save. */
  children: ReactNode;
};

/** Thumbnails shown before the column scrolls, as on the reference site. */
const THUMBNAILS_SHOWN = 4;
/** One thumbnail and the gap below it: 70px and 12px. */
const THUMBNAIL_STEP = 82;

/**
 * Column of thumbnails beside the large image, as on the reference site: the open one has a dark border, a round arrow
 * scrolls the column, round buttons lie on the image. Choosing a color shows the image of that color.
 */
export default function ProductGallery({ images: imageList, slug, children }: ProductGalleryProps) {
  const images = sanitize(imageList, "array");
  const options = sanitize(useWatch<AddToCartDetails, "options">({ name: "options" }), "array");
  const chosenIndex = images.findIndex((image) => image?.option && options.includes(image?.option));
  const [index, setIndex] = useState(0);
  const [shownChoice, setShownChoice] = useState(chosenIndex);
  const [atEnd, setAtEnd] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  if (chosenIndex !== shownChoice) {
    setShownChoice(chosenIndex);
    // The first image when the chosen value has none of its own.
    setIndex(Math.max(0, chosenIndex));
  }
  const current = images[index];

  return (
    <div className="flex min-w-0 flex-col-reverse gap-3 md:flex-row">
      <div className="relative md:w-17.5 md:shrink-0">
        <ul
          ref={list}
          aria-label="Product images"
          onScroll={({ currentTarget: { scrollTop, clientHeight, scrollHeight } }) =>
            setAtEnd(scrollTop + clientHeight >= scrollHeight - 1)
          }
          className="flex gap-3 overflow-x-auto scrollbar-none md:absolute md:inset-0 md:flex-col md:overflow-y-auto"
        >
          {images.map((image, imageIndex) => (
            <li key={image?.src} className="shrink-0">
              <Button
                variant="outline"
                aria-label={`Show image ${imageIndex + 1} of ${images.length}`}
                aria-pressed={imageIndex === index}
                onClick={() => setIndex(imageIndex)}
                className={cn(
                  "size-17.5 min-h-0 overflow-hidden rounded-xl bg-media p-0",
                  imageIndex === index ? "border-foreground" : "border-transparent",
                )}
              >
                <Image src={image?.src} alt="" width={70} height={70} className="size-full object-cover" />
              </Button>
            </li>
          ))}
        </ul>
        {images.length > THUMBNAILS_SHOWN && (
          <Button
            variant="outline"
            aria-label={atEnd ? "First images" : "More images"}
            onClick={() =>
              atEnd ? list.current?.scrollTo({ top: 0 }) : list.current?.scrollBy({ top: THUMBNAIL_STEP * (THUMBNAILS_SHOWN - 1) })
            }
            className={cn(roundButtonClassName, "absolute bottom-2 left-1/2 hidden -translate-x-1/2 md:inline-flex")}
          >
            <ChevronDown aria-hidden="true" className={cn("size-4", atEnd && "rotate-180")} />
          </Button>
        )}
      </div>

      <div className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-xl bg-media">
        {current && (
          <Image
            key={current?.src}
            src={current?.src}
            alt={current?.alt}
            fill
            preload={index === 0}
            sizes="(max-width: 768px) 100vw, 343px"
            className="object-contain"
          />
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {children}
          <Tooltip content="Image Search">
            <Button asChild variant="outline" className={roundButtonClassName}>
              <Link href={similarHref(slug)}>
                <ScanSearch aria-hidden="true" className="size-4" />
                <span className="sr-only">Image Search</span>
              </Link>
            </Button>
          </Tooltip>
        </div>
        {index > 0 && (
          <Button
            variant="outline"
            aria-label="Previous image"
            onClick={() => setIndex(index - 1)}
            className={cn(roundButtonClassName, "absolute top-1/2 left-3 -translate-y-1/2")}
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </Button>
        )}
        {index < images.length - 1 && (
          <Button
            variant="outline"
            aria-label="Next image"
            onClick={() => setIndex(index + 1)}
            className={cn(roundButtonClassName, "absolute top-1/2 right-3 -translate-y-1/2")}
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
