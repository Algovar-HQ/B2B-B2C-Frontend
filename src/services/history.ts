// coding-standard: maintained
import "server-only";
import { cookies } from "next/headers";
import { HISTORY_COOKIE, parseHistory } from "@/lib/historyCookie";
import { getProduct } from "@/services/products";

/** Products the visitor looked at on this device, newest first. */
export async function getHistory() {
  const slugs = parseHistory((await cookies()).get(HISTORY_COOKIE)?.value);
  return (await Promise.all(slugs.map(getProduct))).filter((product) => product !== undefined);
}
