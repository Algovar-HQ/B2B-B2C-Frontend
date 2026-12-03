// coding-standard: maintained
import Link from "next/link";
import { Paragraph, Text } from "@/components/ui";
import { orderGroups } from "@/lib/orderStatus";
import { getOrders } from "@/services/orders";
import OrderList from "./OrderList";

const groups = orderGroups.filter(
  ({ value }) => value !== "all" && value !== "completed" && value !== "cancelled",
);

/** Number of orders in each group that needs attention, then the newest orders. */
export default async function OrderOverview() {
  const orders = await getOrders();

  return (
    <>
      <ul className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {groups.map(({ value, label, matches }) => (
          <li key={value}>
            <Link
              href={`/account/orders?status=${value}`}
              className="flex h-full flex-col rounded-surface border border-border bg-surface p-4 shadow-surface hover:border-border-strong focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Text size="xl" strong>{orders.filter(matches).length}</Text>
              <Paragraph size="xs" tone="muted">{label}</Paragraph>
            </Link>
          </li>
        ))}
      </ul>
      <OrderList orders={orders.slice(0, 2)} />
    </>
  );
}
