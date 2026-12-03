// coding-standard: maintained
import "server-only";
import { cookies } from "next/headers";
import { getMarkets } from "@/lib/data/markets";

export const DESTINATION_COOKIE = "destination";

/**
 * The country the shopper chose in the header, if any. It is never guessed from the IP address, and
 * checkout asks for it again.
 */
export async function getDestination() {
  const [cookieStore, markets] = await Promise.all([cookies(), getMarkets()]);
  const country = cookieStore.get(DESTINATION_COOKIE)?.value;
  return markets.find((market) => market.country === country);
}
