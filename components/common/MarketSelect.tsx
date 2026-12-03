// coding-standard: maintained
import { Select, type SelectProps } from "@/components/ui";
import type { Market } from "@/types/market";

/** Destination country. Nothing is preselected: the buyer confirms it. */
export default function MarketSelect({ markets, ...props }: SelectProps & { markets: Market[] }) {
  return (
    <Select autoComplete="country" {...props}>
      <option value="">Choose a country</option>
      {markets.map((market) => (
        <option key={market.country} value={market.country}>
          {market.name}
        </option>
      ))}
    </Select>
  );
}
