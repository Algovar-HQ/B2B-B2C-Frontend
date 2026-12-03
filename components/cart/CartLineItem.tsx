// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { ConfirmDialog } from "@/components/common";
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
        className="size-20 rounded-xs bg-media"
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
        <ConfirmDialog
          triggerLabel={
            <>
              Remove <span className="sr-only">{product.title}</span>
            </>
          }
          title="Remove this item?"
          description={`${product.title} will be removed from your cart.`}
          confirmLabel="Remove"
          onConfirm={removeFromCart.bind(null, item.key)}
        />
      </div>
    </li>
  );
}
