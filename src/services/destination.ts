// coding-standard: maintained
import "server-only";
import { cookies } from "next/headers";
import countries from "@/data/countries.json";
import { sanitize } from "@/lib/utils";
import { getMarkets } from "@/services/markets";

export const DESTINATION_COOKIE = "destination";
export const POSTAL_CODE_COOKIE = "destination-postal-code";

/**
 * Countries of the delivery panel in the header: suggested ones first, then the others by name.
 * Placeholder until the API serves them. Checkout still takes only the enabled markets.
 */
export async function getDestinationCountries() {
  const option = (item?: { country?: string; name?: string }) => ({
    value: item?.country ?? "",
    label: item?.name ?? "",
  });
  return {
    suggested: sanitize(countries?.suggested, "array").map(option),
    others: sanitize(countries?.others, "array").map(option),
  };
}

/**
 * The country the shopper chose in the header, if any, with the postal code they entered there and
 * its market when we deliver there. It is never guessed from the IP address, and checkout asks for it again.
 */
export async function getDestination() {
  const [cookieStore, markets, { suggested, others }] = await Promise.all([
    cookies(),
    getMarkets(),
    getDestinationCountries(),
  ]);
  const country = cookieStore.get(DESTINATION_COOKIE)?.value;
  if (!country || ![...suggested, ...others].some((option) => option.value === country)) return undefined;
  return {
    country,
    postalCode: cookieStore.get(POSTAL_CODE_COOKIE)?.value,
    market: markets.find((market) => market.country === country),
  };
}
