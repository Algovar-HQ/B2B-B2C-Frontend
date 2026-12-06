// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

type HoverGalleryProps = {
  images: { src: string; alt: string }[];
  /** Names of the arrows. */
  text: { previous: string; next: string };
  /** Size and corners of the frame, such as `aspect-square rounded-popup`. */
  className: string;
  /** `sizes` of the picture. */
  sizes: string;
  /** Shows "2/5" at the bottom. */
  counter?: boolean;
  /** Controls over the picture, such as a select box or a link. */
  children?: ReactNode;
};

const arrowClassName =
  "absolute top-1/2 z-10 size-8 min-h-0 -translate-y-1/2 rounded-full border-0 p-0 opacity-0 shadow-float group-hover/gallery:opacity-100 focus-visible:opacity-100";

/** Picture of a card that goes through the others with arrows on hover. */
export default function HoverGallery({ images, text, className, sizes, counter = false, children }: HoverGalleryProps) {
  const [index, setIndex] = useState(0);
  const image = images[index];
  const step = (by: number) => setIndex((current) => (current + by + images.length) % images.length);

  return (
    <div className={cn("group/gallery relative overflow-hidden bg-media", className)}>
      {image && <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />}
      {images.length > 1 && (
        <>
          <Button variant="outline" aria-label={text.previous} onClick={() => step(-1)} className={cn(arrowClassName, "left-3")}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </Button>
          <Button variant="outline" aria-label={text.next} onClick={() => step(1)} className={cn(arrowClassName, "right-3")}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </Button>
        </>
      )}
      {counter && (
        <span className="absolute bottom-3 left-1/2 flex h-6 -translate-x-1/2 items-center gap-1 rounded-full bg-foreground/60 px-3 text-xs font-medium text-background">
          <ImageIcon aria-hidden="true" className="size-3.5" />
          {index + 1}/{images.length}
        </span>
      )}
      {children}
    </div>
  );
}
