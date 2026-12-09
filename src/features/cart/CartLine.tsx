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

/** One variation in a gray box: picture, options, unit price, quantity and the bin. */
export default function CartLine({ item, text }: { item?: CartItem; text?: Partial<CartText> }) {
  if (!item) return null;
  const { product } = item;
  const currency = product?.currency;

  return (
    <li className="flex items-center gap-3 sm:gap-6">
      <SelectBox
        keys={[item.key]}
        selectedCount={item.selected ? 1 : 0}
        label={[product?.title, ...item.options].join(", ")}
      />
      <div className="flex min-h-30 min-w-0 flex-1 flex-wrap items-center gap-y-3 rounded-xl bg-surface-muted">
        {item?.image && (
          <Image
            src={item.image.src}
            alt=""
            width={120}
            height={120}
            className="size-30 shrink-0 rounded-l-xl bg-media object-cover"
          />
        )}
        <div className="ml-5 shrink-0">
          <VariationPicker
            key={item.options.join("|")}
            lineKey={item.key}
            options={product?.options}
            images={product?.images}
            chosen={item.options}
            text={text}
          />
        </div>
        <div className="ml-auto flex flex-wrap items-center justify-end gap-y-2 px-3 pb-3 sm:flex-nowrap sm:px-0 sm:pb-0 sm:pl-5">
          <div className="text-right text-sm leading-4.5">
            <Text className="text-base font-bold">{currency && formatMoney(item.unitPrice, currency)}</Text>
            <Text className="ml-1">/{product?.unit}</Text>{" "}
            <PriceByQuantity
              tiers={product?.tiers}
              currency={currency}
              quantity={item.quantity}
              originalUnitPrice={item.originalUnitPrice}
              title={text?.priceByQuantity}
            />
            {item.originalUnitPrice && currency && (
              <span className="block">
                <Text tone="subtle" className="line-through">{formatMoney(item.originalUnitPrice, currency)}</Text>{" "}
                <Text className="text-sale">{product?.discountLabel}</Text>
              </span>
            )}
          </div>
          <div className="ml-3">
            <CartQuantity
              key={item.quantity}
              lineKey={item.key}
              title={product?.title ?? ""}
              quantity={item.quantity}
              minOrder={product?.minOrder ?? 1}
              orderIncrement={product?.orderIncrement ?? 1}
            />
          </div>
          <div className="flex pl-3 sm:w-18 sm:pl-7">
            <RemoveFromCart keys={[item.key]} text={text?.removeVariation} keepLabel={text?.keep} />
          </div>
        </div>
      </div>
    </li>
  );
}
