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

/** One product inside a supplier card: title, metadata, actions, and its variation rows. */
export default function CartProduct({ product, items, text }: CartProductProps) {
  const lines = sanitize(items, "array");
  const keys = lines.map((item) => item?.key);
  const dispatchBy = lines.map((item) => item?.dispatchBy).filter(Boolean).sort().at(-1);
  const certificates = sanitize(product?.certificates, "array");

  return (
    <div className="py-4">
      <div className="flex items-start gap-3">
        {lines.length > 1 && (
          <div className="pt-0.5">
            <SelectBox
              keys={keys}
              selectedCount={lines.filter((item) => item?.selected).length}
              label={product?.title ?? ""}
            />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <Link
              href={`/products/${product?.slug}`}
              className="line-clamp-2 min-w-0 flex-1 text-base leading-5.5 font-medium text-foreground hover:text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {product?.discountLabel && <SaleTag className="h-5 px-1.5 text-xs" />}
              {product?.title}
            </Link>
            <div className="flex shrink-0 items-center gap-2">
              <MoveToWishlist keys={keys} label={text?.moveToWishlist} />
              <RemoveFromCart keys={keys} text={text?.removeProduct} keepLabel={text?.keep} />
            </div>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {certificates.map((certificate) => (
              <Text
                key={certificate?.name}
                className="rounded-xs bg-certificate-tag px-1.5 py-0.5 text-badge leading-none font-bold text-certificate-tag-foreground"
              >
                {certificate?.name}
              </Text>
            ))}
            {dispatchBy && (
              <span>
                {text?.estimatedDispatch} {formatDate(dispatchBy)}
              </span>
            )}
            <span>
              {dispatchBy ? "· " : ""}
              {text?.minOrder} {formatQuantity(product?.minOrder ?? 1, product?.unit ?? "")}
            </span>
            {!product?.inStock && (
              <Text size="xs" tone="accent" strong>
                · {text?.outOfStock}
              </Text>
            )}
          </div>
        </div>
      </div>

      <ul className="mt-3 flex flex-col gap-2.5">
        {lines.map((item) => (
          <CartLine key={item?.key} item={item} text={text} />
        ))}
      </ul>
    </div>
  );
}
