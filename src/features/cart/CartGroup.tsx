// coding-standard: maintained
import Link from "next/link";
import { sanitize } from "@/lib/utils";
import type { CartItem } from "@/services/cart";
import type { CartText } from "@/types/cart";
import CartProduct from "./CartProduct";
import SelectBox from "./SelectBox";

type CartGroupProps = {
  supplier?: CartItem["supplier"];
  products?: { product: CartItem["product"]; items: CartItem[] }[];
  text?: Partial<CartText>;
};

/** The products of one supplier, with one tick box for all of them. */
export default function CartGroup({ supplier, products, text }: CartGroupProps) {
  const entries = sanitize(products, "array");
  const items = entries.flatMap((entry) => sanitize(entry?.items, "array"));

  return (
    <section aria-label={supplier?.name} className="pb-3.5">
      <div className="rounded-xl bg-surface">
        <div className="flex items-center gap-3 pt-6 sm:gap-6">
          <SelectBox
            keys={items.map((item) => item?.key)}
            selectedCount={items.filter((item) => item?.selected).length}
            label={supplier?.name ?? ""}
          />
          {supplier && (
            <Link
              href={`/suppliers/${supplier.slug}`}
              className="truncate text-lg leading-6 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {supplier.name}
            </Link>
          )}
        </div>
        <div className="mt-3.5">
          {entries.map((entry) => (
            <CartProduct key={entry?.product?.slug} product={entry?.product} items={entry?.items} text={text} />
          ))}
        </div>
      </div>
    </section>
  );
}
