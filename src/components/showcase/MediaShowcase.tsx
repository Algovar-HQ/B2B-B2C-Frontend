// coding-standard: maintained
import { Globe } from "lucide-react";
import Image from "next/image";
import ShowcaseSection from "./ShowcaseSection";

export default function MediaShowcase() {
  return (
    <ShowcaseSection
      id="media"
      title="Media and figures"
      description="Product imagery with alt text and Lucide icons inheriting token colors."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <figure className="overflow-hidden rounded-surface border border-border bg-surface">
          <div className="relative aspect-square bg-media">
            <Image
              src="/products/tshirt-white.jpg"
              alt="Man wearing a plain white cotton t-shirt"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <figcaption className="p-3 text-xs text-muted-foreground">
            Product image with alt text and caption.
          </figcaption>
        </figure>

        <figure className="overflow-hidden rounded-surface border border-border bg-surface">
          <div className="flex aspect-square items-center justify-center bg-surface-muted">
            <Globe className="size-16 text-primary" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <figcaption className="p-3 text-xs text-muted-foreground">
            Lucide icons inherit currentColor from semantic utilities.
          </figcaption>
        </figure>
      </div>
    </ShowcaseSection>
  );
}
