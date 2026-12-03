// coding-standard: maintained
import { Panel } from "@/components/common";
import { Paragraph, Text, TextLink } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/formatMoney";
import { paymentStatusLabels } from "@/lib/orderStatus";
import { getPaymentMethods } from "@/services/account";
import { getOrders } from "@/services/orders";
import RemoveButton from "./RemoveButton";

const cellClassName = "border-b border-border py-3 pr-4 text-left whitespace-nowrap";

/** Saved payment methods, every payment and the invoice of every order. */
export default async function PaymentsView() {
  const [methods, orders] = await Promise.all([getPaymentMethods(), getOrders()]);

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Saved payment methods">
        <ul className="divide-y divide-border">
          {methods.map(({ id, label, detail }) => (
            <li key={id} className="flex flex-wrap items-center justify-between gap-3 py-2">
              <div>
                <Paragraph strong>{label}</Paragraph>
                <Paragraph size="xs" tone="muted">{detail}</Paragraph>
              </div>
              <RemoveButton
                kind="paymentMethod"
                id={id}
                triggerLabel={
                  <>
                    Remove <span className="sr-only">{label}</span>
                  </>
                }
                title="Remove this payment method?"
                description={`${label} will not be offered at checkout.`}
                confirmLabel="Remove"
              />
            </li>
          ))}
        </ul>
        <Paragraph tone="muted" className="mt-4">
          A new card is added on the page of the payment provider when you pay. This site never sees
          its number.
        </Paragraph>
      </Panel>

      <Panel title="Payments">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                {["Date", "Order", "Method", "Reference", "Amount"].map((name) => (
                  <th key={name} scope="col" className={cellClassName}>{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.flatMap(({ id, currency, payments }) =>
                payments.map(({ reference, date, method, amount }) => (
                  <tr key={reference}>
                    <td className={cellClassName}>{formatDate(date)}</td>
                    <td className={cellClassName}>
                      <TextLink href={`/account/orders/${id}`}>{id}</TextLink>
                    </td>
                    <td className={cellClassName}>{method}</td>
                    <td className={cellClassName}>{reference}</td>
                    <td className={cellClassName}>
                      <Text className="font-mono">{formatMoney(amount, currency)}</Text>
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Invoices">
        <ul className="divide-y divide-border">
          {orders.map(({ id, total, currency, paymentStatus }) => (
            <li key={id} className="flex flex-wrap items-center justify-between gap-x-4 text-sm">
              <TextLink
                href={`/account/orders/${id}/invoice`}
                className="inline-flex min-h-11 items-center"
              >
                Invoice for order {id}
              </TextLink>
              <span>
                {paymentStatusLabels[paymentStatus]},{" "}
                <Text className="font-mono">{formatMoney(total, currency)}</Text>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
