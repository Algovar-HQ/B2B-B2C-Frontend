// coding-standard: maintained
import { EmptyState } from "@/components/common";
import { getOrders } from "@/services/orders";
import ReturnList from "./ReturnList";

export default async function ReturnsView() {
  const orders = (await getOrders()).filter(({ returns }) => returns.length > 0);

  return orders.length > 0 ? (
    <ReturnList orders={orders} />
  ) : (
    <EmptyState
      text="You have no refund requests."
      href="/account/orders"
      linkLabel="See your orders"
    />
  );
}
