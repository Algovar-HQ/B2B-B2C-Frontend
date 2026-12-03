// coding-standard: maintained
import Image from "next/image";
import type { TrendingItem } from "@/types/homepage";

export default function FrequentlySearched({
  items,
}: {
  items: TrendingItem[];
}) {
  return (
    <section
      aria-label="Frequently searched"
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-surface border border-border bg-surface p-3 shadow-surface"
        >
          <p className="text-xs text-muted-foreground">{item.label}</p>
          <p className="mt-1 text-sm font-semibold text-foreground">
            {item.title}
          </p>
          <Image
            src={item.image}
            alt=""
            width={64}
            height={64}
            className="mt-2 size-16 rounded-xs"
          />
        </article>
      ))}
    </section>
  );
}
