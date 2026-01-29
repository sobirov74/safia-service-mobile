import { create } from "zustand";
// import { persist, createJSONStorage } from "zustand/middleware";

interface State {
  permissions?: Set<any>;
  permissionHandler: (payload: string[]) => void;
}

const usePermissionStore = create<State>()(
  // persist(
  (set) => ({
    permissions: undefined,
    permissionHandler: (payload: string[]) =>
      set((state) => {
        const permissions = new Set(payload);
        return { ...state, permissions };
      }),
  })
);

export default usePermissionStore;
