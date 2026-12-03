// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { searchHref } from "@/lib/searchHref";
import type { Category } from "@/types/homepage";

export default function CategoryStrip({ items }: { items: Category[] }) {
  return (
    <section className="py-2">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          Categories for you
        </h2>
        <Link
          href="/search"
          className="text-xs text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          View all
        </Link>
      </div>
      <nav aria-label="Product categories" className="flex gap-3 overflow-x-auto pb-2">
        {items.map((item) => (
          <Link
            key={item.name}
            href={searchHref({ category: item.name })}
            className="flex w-20 shrink-0 flex-col items-center gap-2 rounded-control border border-border bg-surface p-2 text-center text-xs text-foreground hover:border-border-strong focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Image
              src={item.image}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-xs"
            />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
