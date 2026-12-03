// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Paragraph } from "@/components/ui";
import { searchHref } from "@/lib/searchHref";
import type { TrendingItem } from "@/types/homepage";

export default function FrequentlySearched({
  items,
}: {
  items: TrendingItem[];
}) {
  return (
    <section
      aria-label="Frequently searched"
      className="grid gap-3 sm:grid-cols-3"
    >
      {items.map((item) => (
        <Link
          key={item.title}
          href={searchHref({ q: item.title })}
          className="flex flex-col rounded-surface border border-border bg-surface p-3 shadow-surface hover:border-border-strong focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Paragraph size="xs" tone="muted">{item.label}</Paragraph>
          <Paragraph strong className="mt-1">
            {item.title}
          </Paragraph>
          <Image
            src={item.image}
            alt=""
            width={128}
            height={128}
            className="m-auto aspect-square w-full max-w-16 rounded-xs bg-media sm:max-w-32"
          />
        </Link>
      ))}
    </section>
  );
}
