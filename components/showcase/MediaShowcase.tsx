// coding-standard: maintained
import Image from "next/image";
import ShowcaseSection from "./ShowcaseSection";

export default function MediaShowcase() {
  return (
    <ShowcaseSection
      id="media"
      title="Media and figures"
      description="Images with meaningful alt text and captions, using local product assets."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <figure className="overflow-hidden rounded-surface border border-border bg-surface">
          <div className="relative aspect-square bg-media">
            <Image
              src="/products/shirt.svg"
              alt="Cotton t-shirt product illustration"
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
            <svg
              viewBox="0 0 24 24"
              className="size-16 text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
            </svg>
          </div>
          <figcaption className="p-3 text-xs text-muted-foreground">
            Inline SVG uses currentColor, so it follows the token palette.
          </figcaption>
        </figure>
      </div>
    </ShowcaseSection>
  );
}
