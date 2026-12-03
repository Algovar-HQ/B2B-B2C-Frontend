import { create } from "zustand";

export type CartItem = {
  productId: string;
  title: string;
  unitPrice: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

/** Starter client store for cart/RFQ items. */
export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((entry) => entry.productId === item.productId);
      if (existing) {
        return {
          items: state.items.map((entry) =>
            entry.productId === item.productId
              ? { ...entry, quantity: entry.quantity + item.quantity }
              : entry,
          ),
        };
      }
      return { items: [...state.items, item] };
    }),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((entry) => entry.productId !== productId),
    })),
  clearCart: () => set({ items: [] }),
}));
