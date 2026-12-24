// coding-standard: maintained
import { ArrowRight, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Button, Paragraph, Title } from "@/components/ui";
import { searchHref } from "@/lib/searchHref";

export type CartEmptyProps = {
  heading: string;
  ctaLabel: string;
};

/** Centered empty-cart card with quick actions to browse products or request a quote. */
export default function CartEmpty({ heading, ctaLabel }: CartEmptyProps) {
  return (
    <section
      aria-label={heading}
      className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface px-6 py-16 text-center shadow-surface"
    >
      <span className="flex size-16 items-center justify-center rounded-full bg-primary-subtle text-primary-text">
        <ShoppingCart aria-hidden="true" className="size-7 stroke-[1.75]" />
      </span>
      <Title level={2} as="h2" className="mt-4">
        {heading}
      </Title>
      <Paragraph tone="muted" className="mt-1.5 max-w-md">
        Explore wholesale and retail products to add variations to your order, or request a custom quote from verified suppliers.
      </Paragraph>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href={searchHref({})}>
            {ctaLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/rfq">Request a quote</Link>
        </Button>
      </div>
    </section>
  );
}
