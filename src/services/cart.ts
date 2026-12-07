// coding-standard: maintained
import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import cartText from "@/data/cart.json";
import { resolvePrice } from "@/lib/resolvePrice";
import { sanitize } from "@/lib/utils";
import { getProduct } from "@/services/products";
import { getSuppliers } from "@/services/suppliers";
import { cartLineSchema, type CartLine } from "@/schemas/cart.schema";
import type { CartText } from "@/types/cart";

export const CART_COOKIE = "cart";

/** Text of the cart page. Placeholder until the API serves it. */
export async function getCartText() {
  return sanitize<CartText>(cartText);
}

const DAY_MS = 24 * 60 * 60 * 1000;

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

/** The number in a shown price such as "$7.10". Placeholder: the API will send the original unit price itself. */
function amountOf(price?: string) {
  const amount = Number(price?.replace(/[^\d.]/g, ""));
  return amount > 0 ? amount : undefined;
}

type CartSupplier = { slug: string; name: string };

async function resolveLine(line: CartLine, suppliers: (CartSupplier & { productSlugs: string[] })[]) {
  const product = await getProduct(line.slug);
  if (!product) return [];
  const { unitPrice, totalCents } = resolvePrice(product.tiers, line.quantity);
  // The price before the sale, when the product has one and it is higher.
  const listPrice = product.discountLabel ? amountOf(product.originalPrice) : undefined;
  const originalUnitPrice = listPrice && listPrice > unitPrice ? listPrice : undefined;
  const leadTime = product.leadTimes.findLast((item) => line.quantity >= item.minQuantity) ?? product.leadTimes[0];
  const supplier = suppliers.find((item) => item.productSlugs.includes(line.slug));
  return [
    {
      ...line,
      key: cartLineKey(line),
      selected: line.selected !== false,
      product,
      /** The picture of the chosen option, such as the color, or else the main one. */
      image: product.images.find((image) => image.option && line.options.includes(image.option)) ?? product.images[0],
      supplier: supplier && { slug: supplier.slug, name: supplier.name },
      unitPrice,
      originalUnitPrice,
      totalCents,
      total: totalCents / 100,
      originalCents: Math.round((originalUnitPrice ?? unitPrice) * 100) * line.quantity,
      /** Estimate from the lead time of the quantity, as an ISO date. */
      dispatchBy: leadTime && new Date(Date.now() + leadTime.days * DAY_MS).toISOString(),
    },
  ];
}

export type CartItem = Awaited<ReturnType<typeof resolveLine>>[number];

/** Lines by supplier, then by product, in the order they were added. */
function groupItems(items: CartItem[]) {
  const groups: { supplier?: CartSupplier; products: { product: CartItem["product"]; items: CartItem[] }[] }[] = [];
  for (const item of items) {
    let group = groups.find((entry) => entry.supplier?.slug === item.supplier?.slug);
    if (!group) groups.push((group = { supplier: item.supplier, products: [] }));
    let entry = group.products.find(({ product }) => product.slug === item.product.slug);
    if (!entry) group.products.push((entry = { product: item.product, items: [] }));
    entry.items.push(item);
  }
  return groups;
}

/** The cart with its totals. The totals count only the selected lines, as the order will. */
export async function getCart() {
  const [lines, suppliers] = await Promise.all([readCartLines(), getSuppliers()]);
  // The dispatch estimates read the current time.
  await io();
  const productSuppliers = suppliers.map(({ slug, name, products }) => ({
    slug,
    name,
    productSlugs: products.map((product) => product.slug),
  }));
  const items = (await Promise.all(lines.map((line) => resolveLine(line, productSuppliers)))).flat();
  const selectedItems = items.filter((item) => item.selected);
  const sum = (cents: (item: CartItem) => number) =>
    selectedItems.reduce((total, item) => total + cents(item), 0) / 100;
  const subtotal = sum((item) => item.totalCents);
  const originalSubtotal = sum((item) => item.originalCents);
  return {
    items,
    groups: groupItems(items),
    selectedItems,
    currency: items[0]?.product.currency,
    subtotal,
    originalSubtotal,
    savings: Math.round((originalSubtotal - subtotal) * 100) / 100,
  };
}
