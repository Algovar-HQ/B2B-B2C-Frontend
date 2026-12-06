// coding-standard: maintained
import { Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { formatQuantity } from "@/lib/formatQuantity";
import { sanitize } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";
import DiscountLine from "./DiscountLine";

/** The red discount badge with the old price, then the unit price of each quantity range side by side. */
export default function PriceTiers({ product }: { product: ProductDetail }) {
  const tiers = sanitize(product?.tiers, "array");

  return (
    <section aria-label="Prices by quantity">
      <DiscountLine product={product} />
      <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
        {tiers.map((tier, index) => {
          const next = tiers[index + 1];
          return (
            <div key={tier?.minQuantity} className="flex flex-col-reverse justify-end">
              <Text as="dt" tone="subtle" className="text-sm leading-5">
                {next
                  ? `${tier?.minQuantity}-${formatQuantity(next?.minQuantity - 1, product?.unit)}`
                  : `≥${formatQuantity(tier?.minQuantity, product?.unit)}`}
              </Text>
              <Text as="dd" className="text-price font-bold">{formatMoney(tier?.unitPrice, product?.currency)}</Text>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
