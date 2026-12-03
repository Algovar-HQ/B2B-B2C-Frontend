// coding-standard: maintained
import type { ProductDetail } from "@/types/product";

type PriceTiersProps = Pick<ProductDetail, "tiers" | "currency" | "unit">;

export default function PriceTiers({ tiers, currency, unit }: PriceTiersProps) {
  const money = new Intl.NumberFormat("en", { style: "currency", currency });

  return (
    <table className="w-full text-left text-sm">
      <caption className="mb-2 text-left text-xs text-muted-foreground">
        Price per {unit} in {currency}
      </caption>
      <thead>
        <tr className="border-b border-border text-xs text-muted-foreground">
          <th scope="col" className="py-2 font-medium">Quantity</th>
          <th scope="col" className="py-2 text-right font-medium">Unit price</th>
        </tr>
      </thead>
      <tbody>
        {tiers.map((tier, index) => {
          const next = tiers[index + 1];
          return (
            <tr key={tier.minQuantity} className="border-b border-border">
              <td className="py-2 text-foreground">
                {next
                  ? `${tier.minQuantity} - ${next.minQuantity - 1}`
                  : `${tier.minQuantity} or more`}
              </td>
              <td className="py-2 text-right font-mono font-semibold text-foreground">
                {money.format(tier.unitPrice)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
