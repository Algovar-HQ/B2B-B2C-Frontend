// coding-standard: maintained
import type { Product } from "@/types/product";

export type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "partially_shipped"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "unpaid" | "partially_paid" | "paid" | "refunded";

/** Separate from the order status and the payment status. */
export type ReturnStatus = "requested" | "approved" | "received" | "refunded" | "rejected";

/** Stages of an order with the day each one was reached. */
export type OrderStage = "placed" | "paid" | "processing" | "shipped" | "delivered";

export type OrderAddress = {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  phone: string;
};

export type OrderLine = {
  slug: string;
  /** The chosen values in the product's option order. */
  options: string[];
  quantity: number;
  /** Price when the order was placed. */
  unitPrice: number;
};

type Shipment = {
  carrier: string;
  trackingNumber: string;
  trackingUrl?: string;
  shipped: string;
  delivered?: string;
  lines: { slug: string; quantity: number }[];
};

/** A request for a refund or a replacement. */
type ReturnRequest = {
  number: string;
  slug: string;
  quantity: number;
  reason: string;
  resolution: string;
  status: ReturnStatus;
  opened: string;
  amount?: number;
};

export type Order = {
  id: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  /** Order reference of the buyer's company. */
  poNumber?: string;
  note?: string;
  currency: string;
  lines: (OrderLine & Pick<Product, "title" | "image"> & { unit: string; total: number })[];
  supplier?: { slug: string; name: string; responseTime: string };
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  address: OrderAddress;
  dates: Partial<Record<OrderStage, string>>;
  /** Issued by the API: its number and the day payment is due. */
  invoice?: { number: string; due: string };
  /** A refund has a negative amount. */
  payments: { date: string; method: string; amount: number; reference: string }[];
  shipments: Shipment[];
  returns: ReturnRequest[];
  /** The API decides it from the delivery date, the product and the rules of the market. */
  returnable: boolean;
};
