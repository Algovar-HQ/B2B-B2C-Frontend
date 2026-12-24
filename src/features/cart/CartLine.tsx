// coding-standard: maintained
import Image from "next/image";
import { Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import type { CartItem } from "@/services/cart";
import type { CartText } from "@/types/cart";
import CartQuantity from "./CartQuantity";
import PriceByQuantity from "./PriceByQuantity";
import RemoveFromCart from "./RemoveFromCart";
import SelectBox from "./SelectBox";
import VariationPicker from "./VariationPicker";

/** One variation row inside a product: tick box, thumbnail, option picker, price, quantity, and remove action. */
export default function CartLine({ item, text }: { item?: CartItem; text?: Partial<CartText> }) {
  if (!item) return null;
  const { product } = item;
  const currency = product?.currency;

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-border bg-surface-muted/60 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <SelectBox
          keys={[item.key]}
          selectedCount={item.selected ? 1 : 0}
          label={[product?.title, ...item.options].join(", ")}
        />
        {item?.image && (
          <Image
            src={item.image.src}
            alt=""
            width={80}
            height={80}
            className="size-20 shrink-0 rounded-surface border border-border bg-media object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <VariationPicker
            key={item.options.join("|")}
            lineKey={item.key}
            options={product?.options}
            images={product?.images}
            chosen={item.options}
            text={text}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pl-9 sm:flex-nowrap sm:justify-end sm:gap-4 sm:pl-0">
        <div className="text-left text-sm leading-4.5 sm:text-right">
          <div className="flex items-baseline gap-1 sm:justify-end">
            <Text className="font-mono text-base font-bold tabular-nums">
              {currency && formatMoney(item.unitPrice, currency)}
            </Text>
            <Text size="xs" tone="muted">
              /{product?.unit}
            </Text>
            <PriceByQuantity
              tiers={product?.tiers}
              currency={currency}
              quantity={item.quantity}
              originalUnitPrice={item.originalUnitPrice}
              title={text?.priceByQuantity}
            />
          </div>
          {item.originalUnitPrice && currency && (
            <div className="mt-0.5 flex items-center gap-1.5 text-xs sm:justify-end">
              <Text size="xs" tone="subtle" className="font-mono line-through tabular-nums">
                {formatMoney(item.originalUnitPrice, currency)}
              </Text>
              <Text size="xs" strong className="text-sale">
                {product?.discountLabel}
              </Text>
            </div>
          )}
        </div>

        <CartQuantity
          key={item.quantity}
          lineKey={item.key}
          title={product?.title ?? ""}
          quantity={item.quantity}
          minOrder={product?.minOrder ?? 1}
          orderIncrement={product?.orderIncrement ?? 1}
        />

        <RemoveFromCart keys={[item.key]} text={text?.removeVariation} keepLabel={text?.keep} />
      </div>
    </li>
  );
}
