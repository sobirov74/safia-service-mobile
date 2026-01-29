import { PriceSheetsProductsRes } from "@/types/price-sheets";
import { create } from "zustand";

interface State {
  cart: Record<string, PriceSheetsProductsRes>;
  multi_language: number;
  addItem: (v: PriceSheetsProductsRes) => void;
  incrementSelected: (id: string) => void;
  decrementSelected: (id: string) => void;
  deleteItem: (id: string) => void;
  clearCart: () => void;
}

export const usePriceSheetsCartStore = create<State>()((set, get) => ({
  cart: {},
  multi_language: 1,
  addItem: (item) =>
    set((state) => {
      const cart = { ...state.cart };
      if (!cart[item.id]) {
        if (!Object.keys(state.cart)?.length) {
          state.multi_language = item.multi_language || 1;
        }
        if (state.multi_language < item.multi_language!) {
          const multi_lang = state.multi_language + 1;
          state.multi_language = multi_lang;
        }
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

      if (item.amount > 1) {
        cart[id] = { ...item, amount: item.amount - 1 };
      } else {
        delete cart[id];
      }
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
