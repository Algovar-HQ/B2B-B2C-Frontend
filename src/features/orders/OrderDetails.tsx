// coding-standard: maintained
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddressText, Breadcrumb, Panel } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { Alert, Button, Paragraph } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/formatMoney";
import { getOrder } from "@/services/orders";
import OrderActions from "./OrderActions";
import OrderLines from "./OrderLines";
import OrderProgress from "./OrderProgress";
import OrderStatusBadge from "./OrderStatusBadge";
import OrderTotals from "./OrderTotals";
import ReturnList from "./ReturnList";
import ShipmentList from "./ShipmentList";

type OrderDetailsProps = Pick<PageProps<"/account/orders/[id]">, "params">;

export default async function OrderDetails({ params }: OrderDetailsProps) {
  const order = await getOrder((await params).id);
  if (!order) notFound();
  const { id, status, paymentStatus, payments, returns, currency, poNumber, note } = order;

  return (
    <>
      <Breadcrumb items={[{ label: "Orders", href: "/account/orders" }, { label: id }]} />
      <AccountHeading title={`Order ${id}`}>
        <Button asChild variant="outline">
          <Link href={`/account/orders/${id}/invoice`}>Invoice</Link>
        </Button>
      </AccountHeading>
      <div className="mb-6 flex flex-col gap-4">
        <OrderStatusBadge status={status} paymentStatus={paymentStatus} />
        <OrderActions order={order} />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
          <Panel title="Progress">
            {status === "cancelled" ? (
              <Alert title="This order was cancelled">
                {paymentStatus === "refunded"
                  ? "The payment was sent back. Your bank decides when it arrives."
                  : "Nothing was paid."}
              </Alert>
            ) : (
              <OrderProgress dates={order.dates} />
            )}
          </Panel>
          <Panel title="Items">
            <OrderLines lines={order.lines} currency={currency} />
          </Panel>
          {status !== "cancelled" && (
            <Panel title="Shipments">
              <ShipmentList shipments={order.shipments} lines={order.lines} />
            </Panel>
          )}
          {returns.length > 0 && (
            <Panel title="Refunds and after-sales">
              <ReturnList orders={[order]} />
            </Panel>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <Panel title="Summary">
            <OrderTotals order={order} />
          </Panel>
          <Panel title="Payments">
            {payments.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {payments.map(({ date, method, amount, reference }) => (
                  <li key={reference}>
                    <Paragraph strong className="font-mono">{formatMoney(amount, currency)}</Paragraph>
                    <Paragraph size="xs" tone="muted">
                      {amount < 0 ? "Refund" : "Payment"}, {method}, {formatDate(date)}, {reference}
                    </Paragraph>
                  </li>
                ))}
              </ul>
            ) : (
              <Paragraph tone="muted">Nothing has been paid yet.</Paragraph>
            )}
          </Panel>
          <Panel title="Delivery address">
            <AddressText address={order.address} />
          </Panel>
          {(poNumber || note) && (
            <Panel title="Reference and note">
              {poNumber && <Paragraph>PO number: {poNumber}</Paragraph>}
              {note && <Paragraph className="mt-1">{note}</Paragraph>}
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
