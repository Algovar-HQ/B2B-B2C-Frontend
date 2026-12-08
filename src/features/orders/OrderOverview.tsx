// coding-standard: maintained
import { ClipboardList } from "lucide-react";
import Link from "next/link";
import { LinkTabs } from "@/components/common";
import { AccountCard } from "@/components/layout";
import { Button, Paragraph } from "@/components/ui";
import { orderGroups } from "@/lib/orderStatus";
import { getOrders } from "@/services/orders";
import OrderList from "./OrderList";

/** Orders card of the dashboard: the order groups as pills with their numbers, then the two newest orders. */
export default async function OrderOverview() {
  const orders = await getOrders();

  return (
    <AccountCard title="Orders" href="/account/orders">
      <div className="mt-5">
        <LinkTabs
          chips
          label="Order status"
          items={orderGroups.map(({ value, label, matches }) => ({
            label: value === "all" ? label : `${label} (${orders.filter(matches).length})`,
            href: `/account/orders?status=${value}`,
            active: value === "all",
          }))}
        />
      </div>
      {orders.length > 0 ? (
        <div className="mt-5">
          <OrderList orders={orders.slice(0, 2)} />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-10">
          <ClipboardList aria-hidden="true" className="size-14 text-primary-text" />
          <Paragraph>No orders yet</Paragraph>
          <Button asChild variant="outline">
            <Link href="/search">Browse products</Link>
          </Button>
        </div>
      )}
    </AccountCard>
  );
}
