// coding-standard: maintained
import Link from "next/link";
import { Text } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/formatMoney";
import type { Order } from "@/types/order";
import OrderActions from "./OrderActions";
import OrderLines from "./OrderLines";
import OrderStatusBadge from "./OrderStatusBadge";

export default function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {orders.map((order) => (
        <li
          key={order.id}
          className="rounded-surface border border-border bg-surface px-4 shadow-surface"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border py-3 text-xs text-muted-foreground">
            <Text strong>{order.id}</Text>
            {order.dates.placed && <span>{formatDate(order.dates.placed)}</span>}
            {order.supplier && (
              <Link
                href={`/suppliers/${order.supplier.slug}`}
                className="underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {order.supplier.name}
              </Link>
            )}
            <div className="sm:ml-auto">
              <OrderStatusBadge status={order.status} paymentStatus={order.paymentStatus} />
            </div>
          </div>
          <OrderLines lines={order.lines} currency={order.currency} />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-3 text-sm">
            <span>
              Total <Text strong className="font-mono">{formatMoney(order.total, order.currency)}</Text>
            </span>
            <OrderActions order={order} detailsLink />
          </div>
        </li>
      ))}
    </ul>
  );
}
