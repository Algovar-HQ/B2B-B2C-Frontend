// coding-standard: maintained
import Link from "next/link";
import { Button, Card, buttonClassName } from "@/components/ui";
import { getCart } from "@/lib/data/cart";
import { formatMoney } from "@/lib/formatMoney";
import CartLineItem from "./CartLineItem";

export default async function CartView() {
  const { items, currency, subtotal } = await getCart();

  if (!currency) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
        <Link href="/search" className={buttonClassName}>
          Browse products
        </Link>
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

      <Card title="Summary" className="lg:sticky lg:top-6">
        <div className="flex justify-between gap-4 text-sm text-foreground">
          <span>Subtotal ({currency})</span>
          <span className="font-mono font-semibold">{formatMoney(subtotal, currency)}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Shipping, tax and duties are not included.
        </p>
        <Button disabled className="mt-4 w-full">
          Go to checkout
        </Button>
        <p className="mt-2 text-xs text-muted-foreground">
          Checkout is not available yet.
        </p>
      </Card>
    </div>
  );
}
