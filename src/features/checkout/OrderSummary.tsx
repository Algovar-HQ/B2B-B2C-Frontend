// coding-standard: maintained
import { AmountRow } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle, Paragraph, TextLink } from "@/components/ui";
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
        <CardTitle as="h2">Order summary</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3 border-b border-border pb-4">
          {items.map((item) => (
            <li key={item.key}>
              <AmountRow label={item.product.title} value={formatMoney(item.total, currency)} />
              <Paragraph size="xs" tone="muted">
                {[...item.options, `Quantity ${item.quantity}`].join(", ")}
              </Paragraph>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 pt-4">
          <AmountRow label={`Subtotal (${currency})`} value={formatMoney(subtotal, currency)} />
          <Paragraph size="xs" tone="muted">
            Shipping, tax, duties and the final total are not available yet.
          </Paragraph>
          <TextLink href="/cart" size="sm">
            Edit cart
          </TextLink>
        </div>
      </CardContent>
    </Card>
  );
}
