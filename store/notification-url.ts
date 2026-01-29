import { create } from "zustand";

type Params = {
  pathname?: string;
  params?: object;
};

interface NotificationUrlState {
  notificationUrl?: string;
  params?: object;
  setUrl: (p: Params) => void;
  clearRoute: () => void;
}

export const useUrlStore = create<NotificationUrlState>()((set) => ({
  notificationUrl: "",
  setUrl: (p: Params) => {
    set((state) => ({
      ...state,
      notificationUrl: p.pathname,
      params: p.params,
    }));
  },
  clearRoute: () => {
    set(() => ({ params: undefined, notificationUrl: "" }));
  },
}));
