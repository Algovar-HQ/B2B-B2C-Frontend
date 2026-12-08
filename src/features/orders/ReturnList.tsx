// coding-standard: maintained
import { Badge, Paragraph, TextLink } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/formatMoney";
import { formatQuantity } from "@/lib/formatQuantity";
import { returnStatusLabels } from "@/lib/orderStatus";
import type { Order } from "@/types/order";

/** Refund and replacement requests of the orders. */
export default function ReturnList({ orders }: { orders: Order[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {orders.flatMap((order) =>
        order.returns.map((request) => {
          const line = order.lines.find(({ slug }) => slug === request.slug);
          return (
            <li key={request.number} className="rounded-surface border border-border bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Paragraph strong>{request.number}</Paragraph>
                <Badge variant="primary">{returnStatusLabels[request.status]}</Badge>
              </div>
              {line && (
                <Paragraph className="mt-2">
                  {line.title}, {formatQuantity(request.quantity, line.unit)}
                </Paragraph>
              )}
              <Paragraph size="xs" tone="muted" className="mt-1">
                {request.reason}. {request.resolution}
                {request.amount !== undefined && ` of ${formatMoney(request.amount, order.currency)}`},
                opened {formatDate(request.opened)}.
              </Paragraph>
              <TextLink
                href={`/account/orders/${order.id}`}
                size="sm"
                className="inline-flex min-h-11 items-center"
              >
                Order {order.id}
              </TextLink>
            </li>
          );
        }),
      )}
    </ul>
  );
}
