// coding-standard: maintained
import { AmountRow } from "@/components/common";
import { formatMoney } from "@/lib/formatMoney";
import type { Order } from "@/types/order";

/** Amounts of the order in its own currency. */
export default function OrderTotals({ order }: { order: Order }) {
  const { currency, subtotal, shipping, discount, tax, total } = order;

  return (
    <div className="flex flex-col gap-2">
      <AmountRow label="Subtotal" value={formatMoney(subtotal, currency)} />
      <AmountRow label="Shipping" value={formatMoney(shipping, currency)} />
      {discount > 0 && <AmountRow label="Discount" value={formatMoney(-discount, currency)} />}
      <AmountRow label="Tax" value={formatMoney(tax, currency)} />
      <AmountRow label={`Total (${currency})`} value={formatMoney(total, currency)} />
    </div>
  );
}
