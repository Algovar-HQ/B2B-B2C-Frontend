// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Paragraph, Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { formatQuantity } from "@/lib/formatQuantity";
import type { Order } from "@/types/order";

/** The ordered items with their options, quantity and price at the time. */
export default function OrderLines({ lines, currency }: Pick<Order, "lines" | "currency">) {
  return (
    <ul className="divide-y divide-border">
      {lines.map(({ slug, title, image, options, quantity, unit, unitPrice, total }) => (
        <li key={[slug, ...options].join("|")} className="flex items-start gap-4 py-4">
          <Image
            src={image}
            alt=""
            width={80}
            height={80}
            className="size-20 shrink-0 rounded-xs bg-media"
          />
          <div className="min-w-0 flex-1 text-sm">
            <Link
              href={`/products/${slug}`}
              className="hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {title}
            </Link>
            {options.length > 0 && (
              <Paragraph size="xs" tone="muted" className="mt-1">{options.join(", ")}</Paragraph>
            )}
            <Paragraph size="xs" tone="muted" className="mt-1">
              {formatQuantity(quantity, unit)} at {formatMoney(unitPrice, currency)}
            </Paragraph>
          </div>
          <Text size="sm" strong className="font-mono">{formatMoney(total, currency)}</Text>
        </li>
      ))}
    </ul>
  );
}
