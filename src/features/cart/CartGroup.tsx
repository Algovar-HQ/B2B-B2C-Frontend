// coding-standard: maintained
import { Store } from "lucide-react";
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

/** One supplier card holding its grouped products and variations. */
export default function CartGroup({ supplier, products, text }: CartGroupProps) {
  const entries = sanitize(products, "array");
  const items = entries.flatMap((entry) => sanitize(entry?.items, "array"));

  return (
    <section
      aria-label={supplier?.name}
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-surface"
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface-muted px-4 py-3">
        <SelectBox
          keys={items.map((item) => item?.key)}
          selectedCount={items.filter((item) => item?.selected).length}
          label={supplier?.name ?? ""}
        />
        {supplier && (
          <Link
            href={`/suppliers/${supplier.slug}`}
            className="inline-flex min-w-0 items-center gap-2 text-base font-semibold text-foreground hover:text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Store aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{supplier.name}</span>
          </Link>
        )}
      </div>
      <div className="divide-y divide-border px-4">
        {entries.map((entry) => (
          <CartProduct key={entry?.product?.slug} product={entry?.product} items={entry?.items} text={text} />
        ))}
      </div>
    </section>
  );
}
