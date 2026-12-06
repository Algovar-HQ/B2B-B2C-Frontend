// coding-standard: maintained
import { create } from "zustand";

export type CompareItem = { slug: string; title: string; image: string; price: string };

/** Most products the bar takes at once. */
export const MAX_COMPARE = 10;

/** Products chosen on the search results to compare, the last chosen first. */
export const useCompareStore = create<{ items: CompareItem[] }>(() => ({ items: [] }));

export function toggleCompare(item: CompareItem) {
  useCompareStore.setState(({ items }) => {
    if (items.some(({ slug }) => slug === item.slug)) return { items: items.filter(({ slug }) => slug !== item.slug) };
    return items.length < MAX_COMPARE ? { items: [item, ...items] } : { items };
  });
}

export function clearCompare() {
  useCompareStore.setState({ items: [] });
}
