import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import type { TrendingItem } from "@/types";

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
        <Card key={item.title} className="p-0">
          <CardContent className="p-3.5">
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
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
