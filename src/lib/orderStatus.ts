// coding-standard: maintained
import type { Order, OrderStage, OrderStatus, PaymentStatus, ReturnStatus } from "@/types/order";

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "Pending",
  paid: "Paid",
  processing: "Preparing to ship",
  partially_shipped: "Partially shipped",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  unpaid: "Unpaid",
  partially_paid: "Partially paid",
  paid: "Paid",
  refunded: "Refunded",
};

export const returnStatusLabels: Record<ReturnStatus, string> = {
  requested: "Waiting for review",
  approved: "Approved",
  received: "Received by the supplier",
  refunded: "Refunded",
  rejected: "Rejected",
};

export const orderStages: { stage: OrderStage; label: string }[] = [
  { stage: "placed", label: "Order placed" },
  { stage: "paid", label: "Payment received" },
  { stage: "processing", label: "Preparing to ship" },
  { stage: "shipped", label: "Shipped" },
  { stage: "delivered", label: "Delivered" },
];

/** Tabs of the order list. An order can be in more than one. */
export const orderGroups = [
  { value: "all", label: "All", matches: () => true },
  {
    value: "unpaid",
    label: "Unpaid",
    matches: ({ status, paymentStatus }: Order) =>
      status !== "cancelled" && (paymentStatus === "unpaid" || paymentStatus === "partially_paid"),
  },
  {
    value: "preparing",
    label: "Preparing to ship",
    matches: ({ status }: Order) => status === "paid" || status === "processing",
  },
  {
    value: "delivering",
    label: "Delivering",
    matches: ({ status }: Order) => status === "partially_shipped" || status === "shipped",
  },
  {
    value: "returns",
    label: "Refunds and after-sales",
    matches: ({ returns }: Order) => returns.length > 0,
  },
  {
    value: "completed",
    label: "Completed",
    matches: ({ status }: Order) => status === "delivered",
  },
  {
    value: "cancelled",
    label: "Cancelled",
    matches: ({ status }: Order) => status === "cancelled",
  },
] as const;

export type OrderGroup = (typeof orderGroups)[number]["value"];
