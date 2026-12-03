// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui";
import { removeFromCart } from "@/lib/actions/cart";
import type { CartItem } from "@/lib/data/cart";
import { formatMoney } from "@/lib/formatMoney";
import QuantityForm from "./QuantityForm";

export default function CartLineItem({ item }: { item: CartItem }) {
  const { product } = item;

  return (
    <li className="flex flex-wrap items-start gap-4 border-b border-border py-4">
      <Image
        src={product.image}
        alt=""
        width={80}
        height={80}
        className="size-20 rounded-xs bg-surface-muted"
      />

      <div className="min-w-0 flex-1 basis-40 text-sm">
        <Link
          href={`/products/${product.slug}`}
          className="text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          {product.title}
        </Link>
        {product.options.map((option, index) => (
          <p key={option.name} className="mt-1 text-xs text-muted-foreground">
            {option.name}: {item.options[index]}
          </p>
        ))}
        <p className="mt-1 text-xs text-muted-foreground">
          {formatMoney(item.unitPrice, product.currency)} per {product.unit}
        </p>
        {!product.inStock && (
          <p className="mt-1 text-xs font-medium text-accent-foreground">Out of stock</p>
        )}
      </div>

      <QuantityForm
        lineKey={item.key}
        title={product.title}
        quantity={item.quantity}
        minOrder={product.minOrder}
        orderIncrement={product.orderIncrement}
      />

      <div className="w-28 text-right">
        <p className="font-mono text-sm font-semibold text-foreground">
          {formatMoney(item.total, product.currency)}
        </p>
        <form action={removeFromCart}>
          <Input type="hidden" name="key" value={item.key} />
          {/* Text-styled submit: the one button style is kept for the main action. */}
          <Input
            type="submit"
            value="Remove"
            aria-label={`Remove ${product.title}`}
            className="h-11 w-auto cursor-pointer border-0 bg-transparent px-0 font-medium text-primary hover:underline"
          />
        </form>
      </div>
    </li>
  );
}
