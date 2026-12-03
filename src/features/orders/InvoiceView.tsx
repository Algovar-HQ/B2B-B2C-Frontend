// coding-standard: maintained
import { notFound } from "next/navigation";
import { AddressText, AttributeTable, Breadcrumb } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { Alert, Title } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { paymentStatusLabels } from "@/lib/orderStatus";
import { getOrder } from "@/services/orders";
import OrderLines from "./OrderLines";
import OrderTotals from "./OrderTotals";
import PrintButton from "./PrintButton";

type InvoiceViewProps = Pick<PageProps<"/account/orders/[id]/invoice">, "params">;

/** Printable page. The API will issue the real invoice with its number and due date. */
export default async function InvoiceView({ params }: InvoiceViewProps) {
  const order = await getOrder((await params).id);
  if (!order) notFound();
  const { id, dates, poNumber, paymentStatus, supplier, currency } = order;

  return (
    <>
      <div className="print:hidden">
        <Breadcrumb
          items={[
            { label: "Orders", href: "/account/orders" },
            { label: id, href: `/account/orders/${id}` },
            { label: "Invoice" },
          ]}
        />
      </div>
      <AccountHeading sample title={`Invoice for order ${id}`}>
        <PrintButton />
      </AccountHeading>
      <Alert title="Not a valid invoice" className="mb-6">
        This is a preview with sample data. It has no invoice number and cannot be used for tax.
      </Alert>
      <AttributeTable
        title="Details"
        titleTag="h2"
        items={[
          { name: "Order date", value: dates.placed ? formatDate(dates.placed) : "Not available" },
          { name: "Payment", value: paymentStatusLabels[paymentStatus] },
          { name: "Seller", value: supplier?.name ?? "Not available" },
          { name: "PO number", value: poNumber ?? "None" },
          { name: "Currency", value: currency },
          { name: "Due date", value: "Not available" },
        ]}
      />
      <Title level={4} as="h2">Ship to</Title>
      <AddressText address={order.address} />
      <div className="my-6 border-y border-border">
        <OrderLines lines={order.lines} currency={currency} />
      </div>
      <div className="ml-auto max-w-sm">
        <OrderTotals order={order} />
      </div>
    </>
  );
}
