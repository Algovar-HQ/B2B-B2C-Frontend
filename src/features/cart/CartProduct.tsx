// coding-standard: maintained
import Link from "next/link";
import { SaleTag } from "@/components/common";
import { Text } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatQuantity } from "@/lib/formatQuantity";
import { sanitize } from "@/lib/utils";
import type { CartItem } from "@/services/cart";
import type { CartText } from "@/types/cart";
import CartLine from "./CartLine";
import MoveToWishlist from "./MoveToWishlist";
import RemoveFromCart from "./RemoveFromCart";
import SelectBox from "./SelectBox";

type CartProductProps = {
  product?: CartItem["product"];
  items?: CartItem[];
  text?: Partial<CartText>;
};

/** A product of the cart: its title with the actions, certificates, dispatch estimate and minimum order, then its variations. */
export default function CartProduct({ product, items, text }: CartProductProps) {
  const lines = sanitize(items, "array");
  const keys = lines.map((item) => item?.key);
  // The latest estimate of its lines.
  const dispatchBy = lines.map((item) => item?.dispatchBy).filter(Boolean).sort().at(-1);

  return (
    <div className="py-3.5">
      <div className="flex items-center gap-3 sm:gap-6">
        <SelectBox
          keys={keys}
          selectedCount={lines.filter((item) => item?.selected).length}
          label={product?.title ?? ""}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-5">
            <Link
              href={`/products/${product?.slug}`}
              className="line-clamp-2 min-w-0 flex-1 text-base leading-5.5 font-medium hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {product?.discountLabel && <SaleTag className="h-5.5 px-1.5 text-sm" />}
              {product?.title}
            </Link>
            <div className="flex shrink-0 items-center gap-5 pr-5">
              <MoveToWishlist keys={keys} label={text?.moveToWishlist} />
              <RemoveFromCart keys={keys} text={text?.removeProduct} keepLabel={text?.keep} />
            </div>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm leading-5">
            {sanitize(product?.certificates, "array").map((certificate) => (
              <Text
                key={certificate?.name}
                className="rounded-xs bg-certificate-tag px-1 text-xs leading-4 font-bold text-certificate-tag-foreground"
              >
                {certificate?.name}
              </Text>
            ))}
            {sanitize(product?.certificates, "array").length > 0 && dispatchBy && <Text tone="subtle">·</Text>}
            {dispatchBy && (
              <Text>
                {text?.estimatedDispatch} {formatDate(dispatchBy)}
              </Text>
            )}
            {!product?.inStock && <Text tone="accent" strong>{text?.outOfStock}</Text>}
          </div>
          <Text as="span" tone="subtle" className="mt-1.5 block text-sm leading-4.5">
            {text?.minOrder} {formatQuantity(product?.minOrder ?? 1, product?.unit ?? "")}
          </Text>
        </div>
      </div>
      <ul className="mt-3 flex flex-col gap-3">
        {lines.map((item) => (
          <CartLine key={item?.key} item={item} text={text} />
        ))}
      </ul>
    </div>
  );
}
