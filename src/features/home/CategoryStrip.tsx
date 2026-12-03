// coding-standard: maintained
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { searchHref } from "@/lib/searchHref";
import type { Category } from "@/types/homepage";

/** Scrolls sideways on small screens, a vertical list beside the search tiles on large ones. */
export default function CategoryStrip({ items }: { items: Category[] }) {
  return (
    <section className="min-w-0 py-2 lg:rounded-surface lg:bg-surface-muted lg:p-3">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          Categories for you
        </h2>
        <Link
          href="/search"
          className="text-xs text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          View all
        </Link>
      </div>
      <nav aria-label="Product categories" className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:pb-0">
        {items.map((item) => (
          <Link
            key={item.name}
            href={searchHref({ category: item.name })}
            className="flex w-20 shrink-0 flex-col items-center gap-2 rounded-control border border-border bg-surface p-2 text-center text-xs text-foreground hover:border-border-strong focus-visible:outline-2 focus-visible:outline-ring lg:min-h-11 lg:w-full lg:flex-row lg:border-0 lg:bg-transparent lg:py-0 lg:text-left lg:text-sm lg:hover:underline"
          >
            <Image
              src={item.image}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-xs bg-media lg:size-6"
            />
            <span>{item.name}</span>
            <ChevronRight aria-hidden="true" className="ml-auto hidden size-4 lg:block" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
