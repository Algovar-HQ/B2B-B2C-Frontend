// coding-standard: maintained
import "server-only";
import worldwide from "@/data/worldwide.json";
import { sanitize } from "@/lib/utils";
import { getProductSlugs } from "@/services/products";
import { getSuppliers } from "@/services/suppliers";
import type { IndustryHub, WorldwideData, WorldwidePick, WorldwideProduct } from "@/types/worldwide";

/** Text of the worldwide page. Placeholder until the API exists. */
export async function getWorldwideText() {
  return sanitize<WorldwideData>(worldwide);
}

/** Products of each country and category, the largest groups first. */
function hubsOf(products: WorldwideProduct[]) {
  const hubs: IndustryHub[] = [];
  for (const product of products) {
    const hub = hubs.find((item) => item?.country === product?.country && item?.category === product?.category);
    if (hub) hub.products.push(product);
    else hubs.push({ country: product?.country, category: product?.category, products: [product] });
  }
  return hubs.sort((first, second) => sanitize(second?.products, "array").length - sanitize(first?.products, "array").length);
}

/** One pick a category: a product with a lower price, else a best seller, else the first with its dispatch time. */
function picksOf(products: WorldwideProduct[]) {
  const picks = sanitize(worldwide?.picks);
  const categories = [...new Set(products.map((product) => product?.category))];
  return categories.map((category): WorldwidePick => {
    const inCategory = products.filter((product) => product?.category === category);
    const deal = inCategory.find((product) => product?.originalPrice);
    if (deal) return { kind: "deal", category, product: deal, note: picks.deal?.note };
    const seller = inCategory.find((product) => product?.sold);
    if (seller) return { kind: "trending", category, product: seller, note: seller?.sold };
    const [first] = inCategory;
    const days = sanitize(first?.leadTimes, "array")[0]?.days;
    return { kind: "fast", category, product: first, note: days === undefined ? undefined : `${picks.fast?.note} ${days} days` };
  });
}

/**
 * Supplier countries and, for one of them or for all, the industry hubs, the products and either the picks (all)
 * or the verified suppliers (one country). Placeholder until the API exists.
 */
export async function getWorldwide(country = "") {
  const [suppliers, slugs] = await Promise.all([getSuppliers(), getProductSlugs()]);
  const all = sanitize(suppliers, "array");
  const order = sanitize(slugs, "array");
  const countries = [...new Set(all.map((supplier) => supplier?.country))].sort();
  const selected = countries.includes(country) ? country : "";
  const shown = all.filter((supplier) => !selected || supplier?.country === selected);
  const products = shown
    .flatMap((supplier) =>
      sanitize(supplier?.products, "array").map((product) => ({ ...product, verified: Boolean(supplier?.verified) })),
    )
    .sort((first, second) => order.indexOf(first?.slug) - order.indexOf(second?.slug));

  return {
    countries,
    selected,
    hubs: hubsOf(products),
    picks: selected ? [] : picksOf(products),
    suppliers: selected ? shown.filter((supplier) => supplier?.verified) : [],
    products,
  };
}
