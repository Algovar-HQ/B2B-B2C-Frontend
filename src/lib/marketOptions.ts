// coding-standard: maintained
import type { Market } from "@/types/market";

/** Destination countries as options for a `select` field. */
export function marketOptions(markets: Market[]) {
  return markets.map(({ country, name }) => ({ value: country, label: name }));
}
