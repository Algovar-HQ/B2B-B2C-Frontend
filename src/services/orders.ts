// coding-standard: maintained
import "server-only";
import orders from "@/data/orders.json";
import { getProduct } from "@/services/products";
import { getSupplierOf } from "@/services/suppliers";
import type { Order, OrderLine } from "@/types/order";

type OrderRecord = Omit<
  Order,
  "lines" | "supplier" | "subtotal" | "total" | "payments" | "shipments" | "returns" | "returnable"
> &
  Partial<Pick<Order, "payments" | "shipments" | "returns" | "returnable">> & { lines: OrderLine[] };

/** Adds what the API will send with the order: product texts and totals. One order has one supplier. */
async function resolveOrder({ lines, ...order }: OrderRecord): Promise<Order> {
  const products = await Promise.all(lines.map(({ slug }) => getProduct(slug)));
  const supplier = await getSupplierOf(lines[0].slug);
  // Whole cents keep the sums exact.
  const lineCents = lines.map((line) => Math.round(line.unitPrice * 100) * line.quantity);
  const subtotalCents = lineCents.reduce((sum, cents) => sum + cents, 0);

  return {
    payments: [],
    shipments: [],
    returns: [],
    returnable: false,
    ...order,
    lines: lines.map((line, index) => ({
      ...line,
      title: products[index]?.title ?? line.slug,
      image: products[index]?.image ?? "",
      unit: products[index]?.unit ?? "",
      total: lineCents[index] / 100,
    })),
    supplier: supplier && {
      slug: supplier.slug,
      name: supplier.name,
      responseTime: supplier.responseTime,
    },
    subtotal: subtotalCents / 100,
    total:
      (subtotalCents + Math.round((order.shipping + order.tax - order.discount) * 100)) / 100,
  };
}

/** Sample orders, newest first. No real buyer placed them. */
export async function getOrders(): Promise<Order[]> {
  return Promise.all((orders as OrderRecord[]).map(resolveOrder));
}

export async function getOrder(id: string) {
  return (await getOrders()).find((order) => order.id === id);
}
