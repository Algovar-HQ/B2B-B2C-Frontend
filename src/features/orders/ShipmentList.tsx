// coding-standard: maintained
import { Paragraph, TextLink } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatQuantity } from "@/lib/formatQuantity";
import type { Order } from "@/types/order";

/** An order can ship in several parts, each with its own tracking number. */
export default function ShipmentList({ shipments, lines }: Pick<Order, "shipments" | "lines">) {
  if (shipments.length === 0) return <Paragraph tone="muted">Nothing has shipped yet.</Paragraph>;

  return (
    <ul className="flex flex-col gap-4">
      {shipments.map((shipment) => (
        <li key={shipment.trackingNumber} className="rounded-control bg-surface-muted p-4">
          <Paragraph strong>
            {shipment.carrier}, {shipment.trackingNumber}
          </Paragraph>
          <Paragraph size="xs" tone="muted" className="mt-1">
            Shipped {formatDate(shipment.shipped)}
            {shipment.delivered && `, delivered ${formatDate(shipment.delivered)}`}
          </Paragraph>
          {shipment.lines.map(({ slug, quantity }) => {
            const line = lines.find((item) => item.slug === slug);
            return (
              line && (
                <Paragraph key={slug} size="xs" className="mt-1">
                  {line.title}: {quantity} of {formatQuantity(line.quantity, line.unit)}
                </Paragraph>
              )
            );
          })}
          {shipment.trackingUrl && (
            <TextLink
              href={shipment.trackingUrl}
              target="_blank"
              size="sm"
              className="inline-flex min-h-11 items-center"
            >
              Track at the carrier (opens in a new tab)
            </TextLink>
          )}
        </li>
      ))}
    </ul>
  );
}
