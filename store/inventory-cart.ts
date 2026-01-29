import { InventoryProductRes } from "@/types/inventory";
import { create } from "zustand";

export interface InventoryProductLocal extends InventoryProductRes {
  amount: number;
  sphere?: "retail" | "factory";
}

interface State {
  cart: Record<string, InventoryProductLocal>;
  addItem: (v: InventoryProductLocal) => void;
  incrementSelected: (id: string) => void;
  decrementSelected: (id: string) => void;
  deleteItem: (id: string) => void;
  clearCart: () => void;
}

export const useInvCartStore = create<State>()((set) => ({
  cart: {},
  addItem: (item) =>
    set((state) => {
      const cart = { ...state.cart };
      if (!cart[item.id]) {
        cart[item.id] = { ...item, amount: 1 };
      } else {
        cart[item.id].amount += item.amount;
      }
      return { cart };
    }),

  incrementSelected: (id) =>
    set((state) => {
      const cart = { ...state.cart };
      if (cart[id]) {
        cart[id] = { ...cart[id], amount: cart[id].amount + 1 };
      }
      return { cart };
    }),

  decrementSelected: (id) =>
    set((state) => {
      const cart = { ...state.cart };
      const item = cart[id];
      if (!item) return { cart };
      if (item.amount > 1) cart[id] = { ...item, amount: item.amount - 1 };
      else delete cart[id];

      return { cart };
    }),

  deleteItem: (id) =>
    set((state) => {
      const cart = { ...state.cart };
      delete cart[id];
      return { cart };
    }),

  clearCart: () => set({ cart: {} }),
}));
