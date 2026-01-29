// /marketing/api/v1/truck-requests/mobile

import useAuthStore from "@/store/auth";
import {
  BarCategoriesRes,
  BarRequestBody,
  BarRequestParams,
  BarRequestRes,
  BarRequestsParams,
  BarRequestsRes,
  CategoryParams,
} from "@/types/bar";
import { BasePaginateRes } from "@/types/base";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const barRequestMutation = () => {
  return useMutation({
    mutationKey: ["bar_request_mutation"],
    mutationFn: async (body: BarRequestBody) => {
      const { data } = await baseApi.post("/bar/tickets/mobile", body);
      return data;
    },
  });
};

export const getMyBarRequests = ({
  enabled = true,
  ...params
}: BarRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["bar-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/bar/tickets/mobile/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<BarRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyBarRequest = ({ enabled = true, id }: BarRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["bar-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/bar/tickets/mobile/my/${id}`)
        .then(({ data: response }) => response as BarRequestRes),
    enabled: !!token && enabled,
  });
};

export const getBarCategories = ({ enabled = true }: CategoryParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["bar-categories"],
    queryFn: () =>
      baseApi
        .get("/bar/categories/")
        .then(
          ({ data: response }) => response as BasePaginateRes<BarCategoriesRes>
        ),
    enabled: !!token && enabled,
  });
};
