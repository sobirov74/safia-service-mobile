import useAuthStore from "@/store/auth";
import { MeRes, UserBody } from "@/types/me";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getMe = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["me"],
    queryFn: ({ signal }) =>
      baseApi
        .get("/base/api/v1/me", { signal })
        .then(({ data: response }) => response as MeRes),
    enabled: !!token && enabled,
  });
};

export const userMutation = () => {
  return useMutation({
    mutationKey: ["user_mutation"],
    mutationFn: async ({ id, ...body }: UserBody) => {
      const { data } = await baseApi.put(`/base/api/v1/users/${id}`, body);
      return data;
    },
  });
};
