import { create } from "zustand";
import { persist } from "zustand/middleware";

export const MAX_SETS = 99;

interface CartState {
  /** Product id to number of sets. */
  items: Record<string, number>;
  add: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: {},
      add: (id) => set(({ items }) => ({ items: { ...items, [id]: Math.min((items[id] ?? 0) + 1, MAX_SETS) } })),
      setQuantity: (id, quantity) =>
        set(({ items }) => {
          const next = { ...items };
          if (quantity < 1) delete next[id];
          else next[id] = Math.min(quantity, MAX_SETS);
          return { items: next };
        }),
      clear: () => set({ items: {} }),
    }),
    // Read after mount so server and first client render match.
    { name: "bhullea-cart", skipHydration: true },
  ),
);
