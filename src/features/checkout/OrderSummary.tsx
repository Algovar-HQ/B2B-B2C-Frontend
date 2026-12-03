// coding-standard: maintained
import Link from "next/link";
import { AmountRow } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import type { CartItem } from "@/services/cart";
import { formatMoney } from "@/lib/formatMoney";

type OrderSummaryProps = {
  items: CartItem[];
  currency: string;
  subtotal: number;
};

export default function OrderSummary({ items, currency, subtotal }: OrderSummaryProps) {
  return (
    <Card className="lg:sticky lg:top-(--layout-header-height)">
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3 border-b border-border pb-4">
          {items.map((item) => (
            <li key={item.key}>
              <AmountRow label={item.product.title} value={formatMoney(item.total, currency)} />
              <p className="text-xs text-muted-foreground">
                {[...item.options, `Quantity ${item.quantity}`].join(", ")}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 pt-4">
          <AmountRow label={`Subtotal (${currency})`} value={formatMoney(subtotal, currency)} />
          <p className="text-xs text-muted-foreground">
            Shipping, tax, duties and the final total are not available yet.
          </p>
          <Link
            href="/cart"
            className="text-sm font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            Edit cart
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
