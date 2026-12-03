// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Paragraph } from "@/components/ui";
import type { CartItem } from "@/services/cart";
import { formatMoney } from "@/lib/formatMoney";
import QuantityForm from "./QuantityForm";
import RemoveItem from "./RemoveItem";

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
          <Paragraph key={option.name} size="xs" tone="muted" className="mt-1">
            {option.name}: {item.options[index]}
          </Paragraph>
        ))}
        <Paragraph size="xs" tone="muted" className="mt-1">
          {formatMoney(item.unitPrice, product.currency)} per {product.unit}
        </Paragraph>
        {!product.inStock && (
          <Paragraph size="xs" tone="accent" strong className="mt-1">Out of stock</Paragraph>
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
        <Paragraph strong className="font-mono">
          {formatMoney(item.total, product.currency)}
        </Paragraph>
        <RemoveItem lineKey={item.key} title={product.title} />
      </div>
    </li>
  );
}
