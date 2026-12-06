// coding-standard: maintained
import type { ReactNode } from "react";
import { Paragraph, Text } from "@/components/ui";
import { formatQuantity } from "@/lib/formatQuantity";
import { sanitize } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";
import type { Supplier } from "@/types/supplier";
import BuyButtons from "./BuyButtons";
import DiscountLine from "./DiscountLine";
import SelectNowButton from "./SelectNowButton";

type ProductSidePanelProps = {
  product: ProductDetail;
  supplier?: Pick<Supplier, "name" | "responseTime">;
  /** The sale strip, when the product has a discount. */
  banner?: ReactNode;
};

/**
 * Panel beside the lower sections, as on the reference site (the page keeps it in view): the price, each option with
 * Select now, and the buttons. It sits inside `PurchaseForm`.
 */
export default function ProductSidePanel({ product, supplier, banner }: ProductSidePanelProps) {
  const options = sanitize(product?.options, "array");

  return (
    <aside aria-label="Order summary" className="overflow-hidden rounded-xl bg-surface shadow-card">
      {banner}
      <div className="p-5">
        <DiscountLine product={product} />
        <Text className="mt-1 block text-price font-bold">{product?.price}</Text>
        <Paragraph tone="subtle" className="leading-5">
          Minimum order quantity: {formatQuantity(product?.minOrder, product?.unit)}
        </Paragraph>
        {options.length > 0 && (
          <ul className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            {options.map((option) => (
              <li key={option?.name} className="flex items-center justify-between gap-3">
                <Text className="text-base leading-5.5 font-bold">{option?.name}</Text>
                <SelectNowButton />
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5">
          <BuyButtons product={product} supplier={supplier} />
        </div>
      </div>
    </aside>
  );
}
