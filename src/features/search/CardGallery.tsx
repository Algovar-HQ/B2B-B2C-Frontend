// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import type { ProductDetail } from "@/types/product";

type CardGalleryProps = {
  images: ProductDetail["images"];
  text: { previous: string; next: string };
  /** Controls over the picture, such as Select and the similar products link. */
  children: ReactNode;
};

const arrowClassName =
  "absolute top-1/2 z-10 size-8 min-h-0 -translate-y-1/2 rounded-full p-0 opacity-0 shadow-float group-hover:opacity-100 focus-visible:opacity-100";

/** Square picture of a result card. On hover, arrows go through the other pictures of the product. */
export default function CardGallery({ images, text, children }: CardGalleryProps) {
  const [index, setIndex] = useState(0);
  const image = images[index];
  const step = (by: number) => setIndex((current) => (current + by + images.length) % images.length);

  return (
    <div className="relative aspect-square overflow-hidden rounded-popup bg-media">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
        />
      )}
      {images.length > 1 && (
        <>
          <Button variant="outline" aria-label={text.previous} onClick={() => step(-1)} className={`${arrowClassName} left-3 border-0`}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </Button>
          <Button variant="outline" aria-label={text.next} onClick={() => step(1)} className={`${arrowClassName} right-3 border-0`}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </Button>
        </>
      )}
      {children}
    </div>
  );
}
