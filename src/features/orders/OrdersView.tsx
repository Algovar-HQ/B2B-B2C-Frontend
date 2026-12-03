// coding-standard: maintained
import Form from "next/form";
import { EmptyState, LinkTabs } from "@/components/common";
import { Button, Input } from "@/components/ui";
import { orderGroups } from "@/lib/orderStatus";
import { orderSearchSchema } from "@/schemas/order.schema";
import { getOrders } from "@/services/orders";
import OrderList from "./OrderList";

type OrdersViewProps = Pick<PageProps<"/account/orders">, "searchParams">;

/** Status tabs and search above the orders. Both are kept in the URL. */
export default async function OrdersView({ searchParams }: OrdersViewProps) {
  const { status, q } = orderSearchSchema.parse(await searchParams);
  const orders = await getOrders();
  const found = orders.filter(
    (order) =>
      orderGroups.find(({ value }) => value === status)?.matches(order) &&
      [order.id, order.poNumber, order.supplier?.name, ...order.lines.map(({ title }) => title)]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );

  return (
    <>
      <div className="mb-4 rounded-surface border border-border bg-surface px-3 py-1">
        <LinkTabs
          label="Order status"
          items={orderGroups.map(({ value, label, matches }) => ({
            label: `${label} (${orders.filter(matches).length})`,
            href: `/account/orders?${new URLSearchParams({ status: value, ...(q && { q }) })}`,
            active: value === status,
          }))}
        />
      </div>
      <Form key={q} action="/account/orders" role="search" className="mb-4 flex max-w-xl gap-2">
        <Input type="hidden" name="status" value={status} />
        <Input
          type="search"
          name="q"
          aria-label="Search orders"
          defaultValue={q}
          placeholder="Order number, product, supplier or PO"
        />
        <Button type="submit" variant="secondary">Search</Button>
      </Form>
      {found.length > 0 ? (
        <OrderList orders={found} />
      ) : (
        <EmptyState text="No orders here." href="/search" linkLabel="Browse products" />
      )}
    </>
  );
}
