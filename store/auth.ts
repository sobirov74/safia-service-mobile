import { BranchesRes } from "@/types/branch";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
interface TokenTypes {
  token: string;
  refresh_token?: string;
}
interface State {
  token: string | null;
  refresh_token: string | null;
  branch?: {
    name?: string;
    id?: string;
    country_name?: string;
    timezone?: string;
    country_id?: string;
    country_ids?: string[];
    is_factory?: boolean;
    company_id?: string;
    company_name?: string;
    company_starts_at?: string;
    company_closes_at?: string;
  };
  logoutHandler: () => void;
  loginHandler: (payload: TokenTypes) => void;
  selectBranch: (branch: BranchesRes) => void;
}

const useAuthStore = create<State>()(
  persist(
    (set) => ({
      token: null,
      refresh_token: null,
      branch: undefined,
      logoutHandler: () =>
        set((state) => ({ ...state, token: null, branch: undefined })),
      loginHandler: ({ token, refresh_token }: TokenTypes) =>
        set((state) => ({ ...state, token, refresh_token })),
      selectBranch: (branch: BranchesRes) =>
        set((state) => ({
          ...state,
          branch: {
            ...state.branch,
            ...(!!branch.country_ids?.length && {
              country_ids: branch.country_ids,
            }),
            ...(branch?.name && { name: branch?.name }),
            ...(branch?.id && { id: branch?.id }),
            ...(branch?.company?.id && { company_id: branch?.company?.id }),
            ...(branch?.company?.name && {
              company_name: branch?.company?.name,
            }),
            ...(branch?.company?.order_from && {
              company_starts_at: branch?.company?.order_from,
            }),
            ...(branch?.company?.order_to && {
              company_closes_at: branch?.company?.order_to,
            }),
            ...(branch?.country?.name && {
              country_name: branch?.country?.name,
            }),
            ...(branch?.country?.id && { country_id: branch?.country?.id }),
            ...(!!branch.is_factory && { is_factory: !!branch.is_factory }),
            ...(branch?.country?.timezone && {
              timezone: branch?.country?.timezone,
            }),
          },
        })),
    }),
    {
      name: "auth_zustand",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export default useAuthStore;
