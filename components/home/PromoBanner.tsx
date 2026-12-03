// coding-standard: maintained
import Link from "next/link";
import { buttonClassName } from "@/components/ui";
import type { Promotion } from "@/types/homepage";

export default function PromoBanner({ promotion }: { promotion: Promotion }) {
  return (
    <section className="flex flex-col gap-4 rounded-surface hero-gradient border border-border p-5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start lg:justify-center">
      <div>
        <p className="text-xs font-medium text-accent-foreground">
          {promotion.eyebrow}
        </p>
        <h2 className="mt-1 text-xl font-semibold text-foreground">
          {promotion.title}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {promotion.description}
        </p>
      </div>
      <Link href={promotion.href} className={buttonClassName}>
        {promotion.ctaLabel}
      </Link>
    </section>
  );
}
