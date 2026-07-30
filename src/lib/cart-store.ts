import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useSyncExternalStore } from "react";

export interface CartItem {
  id: string; // derived from slug + size + color
  slug: string;
  name: string;
  image: string;
  size?: string;
  color?: string;
  quantity: number;
  price: number | null;
}

interface CartStore {
  items: CartItem[];
  isDrawerOpen: boolean;
  hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;

  addItem: (newItem: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;

  getTotalItems: () => number;
}

const emptySubscribe = () => () => {};

export function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      hasHydrated: false,

      setHasHydrated: (state: boolean) => set({ hasHydrated: state }),

      addItem: (newItem) => {
        const id = `${newItem.slug}_${newItem.size || "std"}_${newItem.color || "default"}`;
        const existingItems = get().items;
        const existingIndex = existingItems.findIndex((item) => item.id === id);

        if (existingIndex > -1) {
          const updatedItems = [...existingItems];
          updatedItems[existingIndex].quantity += newItem.quantity;
          set({ items: updatedItems, isDrawerOpen: true });
        } else {
          set({
            items: [...existingItems, { ...newItem, id }],
            isDrawerOpen: true,
          });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set({ isDrawerOpen: !get().isDrawerOpen }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: "quill-rest-cart-storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
