// coding-standard: maintained
import { formatMoney } from "@/lib/formatMoney";
import type { ProductDetail } from "@/types/product";

type PriceTiersProps = Pick<ProductDetail, "tiers" | "currency" | "unit">;

/** Unit price for each quantity range, side by side. */
export default function PriceTiers({ tiers, currency, unit }: PriceTiersProps) {
  return (
    <section aria-label="Prices by quantity">
      <p className="text-xs text-muted-foreground">
        Price per {unit} in {currency}
      </p>
      <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-3">
        {tiers.map((tier, index) => {
          const next = tiers[index + 1];
          return (
            <div key={tier.minQuantity} className="flex flex-col-reverse">
              <dt className="text-xs text-muted-foreground">
                {next
                  ? `${tier.minQuantity} - ${next.minQuantity - 1} ${unit}s`
                  : `${tier.minQuantity} or more ${unit}s`}
              </dt>
              <dd className="font-mono text-xl font-semibold text-foreground">
                {formatMoney(tier.unitPrice, currency)}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
