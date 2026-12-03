// coding-standard: maintained
import "server-only";
import { cookies } from "next/headers";
import { getProduct } from "@/services/products";
import { cartLineSchema, type CartLine } from "@/schemas/cart.schema";

export const CART_COOKIE = "cart";

export function cartLineKey({ slug, options }: Pick<CartLine, "slug" | "options">) {
  return [slug, ...options].join("|");
}

/** The cart lives in a cookie until the API exists. It never holds prices. */
export async function readCartLines(): Promise<CartLine[]> {
  const value = (await cookies()).get(CART_COOKIE)?.value;
  if (!value) return [];
  try {
    return cartLineSchema.array().parse(JSON.parse(value));
  } catch {
    return [];
  }
}

async function resolveLine(line: CartLine) {
  const product = await getProduct(line.slug);
  if (!product) return [];
  const tier =
    product.tiers.findLast((item) => line.quantity >= item.minQuantity) ??
    product.tiers[0];
  // Placeholder for the API's price resolution. Whole cents keep the sums exact.
  const totalCents = Math.round(tier.unitPrice * 100) * line.quantity;
  return [
    {
      ...line,
      key: cartLineKey(line),
      product,
      unitPrice: tier.unitPrice,
      totalCents,
      total: totalCents / 100,
    },
  ];
}

export async function getCart() {
  const items = (await Promise.all((await readCartLines()).map(resolveLine))).flat();
  return {
    items,
    currency: items[0]?.product.currency,
    subtotal: items.reduce((sum, item) => sum + item.totalCents, 0) / 100,
  };
}

export type CartItem = Awaited<ReturnType<typeof getCart>>["items"][number];
