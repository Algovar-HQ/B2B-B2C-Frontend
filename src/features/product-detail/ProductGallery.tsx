// coding-standard: maintained
"use client";

import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useWatch } from "react-hook-form";
import { Tooltip } from "@/components/common";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";

type ProductGalleryProps = Pick<ProductDetail, "images"> & {
  /** More buttons on the large image. */
  children: ReactNode;
};

/** Large image with arrows and thumbnails. Choosing a color shows the image of that color. */
export default function ProductGallery({ images, children }: ProductGalleryProps) {
  const options = useWatch<AddToCartDetails, "options">({ name: "options" });
  const chosenIndex = images.findIndex(({ option }) => option && options.includes(option));
  const [index, setIndex] = useState(0);
  const [shownChoice, setShownChoice] = useState(chosenIndex);
  if (chosenIndex !== shownChoice) {
    setShownChoice(chosenIndex);
    // The first image when the chosen value has none of its own.
    setIndex(Math.max(0, chosenIndex));
  }
  const current = images[index];

  return (
    <div className="flex min-w-0 flex-col-reverse gap-3 xl:flex-row">
      <ul aria-label="Product images" className="flex gap-3 overflow-x-auto p-0.5 xl:shrink-0 xl:flex-col">
        {images.map((image, imageIndex) => (
          <li key={image.src}>
            <Button
              variant="outline"
              aria-label={`Show image ${imageIndex + 1} of ${images.length}`}
              aria-pressed={imageIndex === index}
              onClick={() => setIndex(imageIndex)}
              className={cn(
                "size-16 overflow-hidden bg-media p-0",
                imageIndex === index && "border-2 border-primary",
              )}
            >
              <Image src={image.src} alt="" width={64} height={64} className="size-full" />
            </Button>
          </li>
        ))}
      </ul>

      <div className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-surface bg-media">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          preload={index === 0}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {children}
          <Tooltip content="Image Search">
            <Button asChild variant="outline" size="icon">
              <Link href="/image-search">
                <Camera aria-hidden="true" className="size-5" />
                <span className="sr-only">Image Search</span>
              </Link>
            </Button>
          </Tooltip>
        </div>
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous image"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
          className="absolute top-1/2 left-3 -translate-y-1/2"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next image"
          disabled={index === images.length - 1}
          onClick={() => setIndex(index + 1)}
          className="absolute top-1/2 right-3 -translate-y-1/2"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </Button>
      </div>
    </div>
  );
}
