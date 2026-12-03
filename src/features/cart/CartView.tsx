// coding-standard: maintained
import Link from "next/link";
import { AmountRow } from "@/components/common";
import { Button, Card, CardContent, CardHeader, CardTitle, Paragraph } from "@/components/ui";
import { getCart } from "@/services/cart";
import { formatMoney } from "@/lib/formatMoney";
import CartLineItem from "./CartLineItem";

export default async function CartView() {
  const { items, currency, subtotal } = await getCart();

  if (!currency) {
    return (
      <div className="flex flex-col items-start gap-4">
        <Paragraph tone="muted">Your cart is empty.</Paragraph>
        <Button asChild>
          <Link href="/search">Browse products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <ul className="border-t border-border lg:col-span-2">
        {items.map((item) => (
          <CartLineItem key={item.key} item={item} />
        ))}
      </ul>

      <Card className="lg:sticky lg:top-(--layout-header-height)">
        <CardHeader>
          <CardTitle as="h2">Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <AmountRow label={`Subtotal (${currency})`} value={formatMoney(subtotal, currency)} />
          <Paragraph size="xs" tone="muted" className="mt-2">
            Shipping, tax and duties are not included.
          </Paragraph>
          {items.every((item) => item.product.inStock) ? (
            <Button asChild className="mt-4 w-full">
              <Link href="/checkout">Go to checkout</Link>
            </Button>
          ) : (
            <>
              <Button disabled className="mt-4 w-full">
                Go to checkout
              </Button>
              <Paragraph size="xs" tone="accent" className="mt-2">
                Remove the out-of-stock items to continue.
              </Paragraph>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
