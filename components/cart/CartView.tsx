// coding-standard: maintained
import Link from "next/link";
import { AmountRow } from "@/components/common";
import { Button, Card, buttonClassName } from "@/components/ui";
import { getCart } from "@/lib/data/cart";
import { formatMoney } from "@/lib/formatMoney";
import { cn } from "@/lib/utils";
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

      <Card title="Summary" className="lg:sticky lg:top-(--ds-layout-header-height)">
        <AmountRow label={`Subtotal (${currency})`} value={formatMoney(subtotal, currency)} />
        <p className="mt-2 text-xs text-muted-foreground">
          Shipping, tax and duties are not included.
        </p>
        {items.every((item) => item.product.inStock) ? (
          <Link href="/checkout" className={cn(buttonClassName, "mt-4 w-full")}>
            Go to checkout
          </Link>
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
      </Card>
    </div>
  );
}
