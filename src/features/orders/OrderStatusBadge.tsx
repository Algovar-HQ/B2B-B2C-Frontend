// coding-standard: maintained
import { Badge } from "@/components/ui";
import { orderStatusLabels, paymentStatusLabels } from "@/lib/orderStatus";
import type { Order } from "@/types/order";

/** Order status and payment status, which are separate values. */
export default function OrderStatusBadge({
  status,
  paymentStatus,
}: Pick<Order, "status" | "paymentStatus">) {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant={status === "cancelled" ? "default" : "primary"}>
        {orderStatusLabels[status]}
      </Badge>
      <Badge variant={paymentStatus === "unpaid" ? "accent" : "default"}>
        {paymentStatusLabels[paymentStatus]}
      </Badge>
    </div>
  );
}
