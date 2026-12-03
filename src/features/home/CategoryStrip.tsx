import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";

export default function CategoryStrip({ items }: { items: Category[] }) {
  return (
    <section className="py-2">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          Categories for you
        </h2>
        <Link
          href="#featured"
          className="text-xs font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          View all
        </Link>
      </div>
      <nav aria-label="Product categories" className="flex gap-3 overflow-x-auto pb-2">
        {items.map((item) => (
          <Link
            key={item.name}
            href="#featured"
            className="flex min-h-20 w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-control border border-border bg-surface p-2.5 text-center text-xs text-foreground transition-colors duration-fast ease-standard hover:border-border-strong focus-visible:outline-2 focus-visible:outline-ring"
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
