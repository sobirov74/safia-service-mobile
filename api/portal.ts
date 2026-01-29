import { PortalBody } from "@/types/portal";
import { useMutation } from "@tanstack/react-query";
import baseApi from "./base_api";

export const usePortalMutation = () => {
  return useMutation({
    mutationKey: ["portal_mutation"],
    mutationFn: async (body: PortalBody) => {
      const { data } = await baseApi.post("/concerns/api/v1/portal", body);
      return data;
    },
  });
};
