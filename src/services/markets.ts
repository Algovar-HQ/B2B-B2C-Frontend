// coding-standard: maintained
import "server-only";
import markets from "@/data/markets.json";
import { countryName } from "@/lib/countryName";
import type { Market } from "@/types/market";

/** Enabled destination countries. Placeholder until the API serves the market settings. */
export async function getMarkets(): Promise<Market[]> {
  return markets.map((market) => ({ ...market, name: countryName(market.country) }));
}
