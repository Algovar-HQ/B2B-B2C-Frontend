// coding-standard: maintained
"use client";

import Link from "next/link";
import { ConfirmDialog } from "@/components/common";
import { ChatButton } from "@/components/supplier";
import { Button } from "@/components/ui";
import { useChangeOrder, useReorder } from "@/hooks/queries/use-orders";
import type { Order } from "@/types/order";

type OrderActionsProps = {
  order: Pick<Order, "id" | "status" | "paymentStatus" | "supplier" | "returnable">;
  /** Adds the link to the order, for a list. */
  detailsLink?: boolean;
};

/** What the buyer can do with the order in its current state. */
export default function OrderActions({ order, detailsLink = false }: OrderActionsProps) {
  const { id, status, paymentStatus, supplier, returnable } = order;
  const change = useChangeOrder();
  const reorder = useReorder();
  const payable = paymentStatus === "unpaid" || paymentStatus === "partially_paid";

  return (
    <div role="group" aria-label={`Order ${id}`} className="flex flex-wrap items-center gap-3">
      {payable && status !== "cancelled" && (
        <Button disabled={change.isPending} onClick={() => change.mutate({ id, change: "pay" })}>
          {paymentStatus === "unpaid" ? "Pay now" : "Pay the rest"}
        </Button>
      )}
      {status === "shipped" && (
        <Button
          disabled={change.isPending}
          onClick={() => change.mutate({ id, change: "confirmDelivery" })}
        >
          Confirm delivery
        </Button>
      )}
      <Button
        variant="secondary"
        disabled={reorder.isPending}
        onClick={() => reorder.mutate(id)}
      >
        Buy again
      </Button>
      {detailsLink && (
        <Button asChild variant="outline">
          <Link href={`/account/orders/${id}`}>View details</Link>
        </Button>
      )}
      {returnable && (
        <Button asChild variant="outline">
          <Link href={`/account/orders/${id}/return`}>Return or refund</Link>
        </Button>
      )}
      {supplier && <ChatButton name={supplier.name} responseTime={supplier.responseTime} />}
      {status === "pending" && (
        <ConfirmDialog
          triggerLabel="Cancel order"
          title="Cancel this order?"
          description={`Order ${id} will not be prepared or shipped.`}
          confirmLabel="Cancel order"
          onConfirm={() => change.mutateAsync({ id, change: "cancel" })}
        />
      )}
    </div>
  );
}
