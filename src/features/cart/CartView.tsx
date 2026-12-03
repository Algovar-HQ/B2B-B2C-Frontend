// coding-standard: maintained
import Link from "next/link";
import { AmountRow } from "@/components/common";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { getCart } from "@/services/cart";
import { formatMoney } from "@/lib/formatMoney";
import CartLineItem from "./CartLineItem";

export default async function CartView() {
  const { items, currency, subtotal } = await getCart();

  if (!currency) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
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
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <AmountRow label={`Subtotal (${currency})`} value={formatMoney(subtotal, currency)} />
          <p className="mt-2 text-xs text-muted-foreground">
            Shipping, tax and duties are not included.
          </p>
          {items.every((item) => item.product.inStock) ? (
            <Button asChild className="mt-4 w-full">
              <Link href="/checkout">Go to checkout</Link>
            </Button>
          ) : (
            <>
              <Button disabled className="mt-4 w-full">
                Go to checkout
              </Button>
              <p className="mt-2 text-xs text-accent-foreground">
                Remove the out-of-stock items to continue.
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
