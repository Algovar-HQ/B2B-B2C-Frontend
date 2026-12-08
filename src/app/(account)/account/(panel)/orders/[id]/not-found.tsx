// coding-standard: maintained
import { NotFoundMessage } from "@/components/common";

export default function OrderNotFound() {
  return (
    <NotFoundMessage
      title="Order not found"
      text="Check the order number, or see all your orders."
      href="/account/orders"
      linkLabel="See your orders"
    />
  );
}
