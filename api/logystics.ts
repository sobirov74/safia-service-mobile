// /marketing/api/v1/truck-requests/mobile

import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  LogysticsCategoriesRes,
  LogysticsRequestBody,
  LogysticsRequestParams,
  LogysticsRequestRes,
  LogysticsRequestsParams,
  LogysticsRequestsRes,
} from "@/types/logystics";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const logysticRequestMutation = () => {
  return useMutation({
    mutationKey: ["logystics_request_mutation"],
    mutationFn: async (body: LogysticsRequestBody) => {
      const { data } = await baseApi.post(
        "/marketing/api/v1/truck-requests/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyLogysticsRequests = ({
  enabled = true,
  ...params
}: LogysticsRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["logystics-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/marketing/api/v1/truck-requests/mobile/my", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<LogysticsRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyLogysticsRequest = ({
  enabled = true,
  id,
}: LogysticsRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["logystics-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/marketing/api/v1/truck-requests/mobile/my/${id}`)
        .then(({ data: response }) => response as LogysticsRequestRes),
    enabled: !!token && enabled,
  });
};

export const getLogysticsCategories = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["logystics-categories"],
    queryFn: () =>
      baseApi
        .get("/marketing/api/v1/truck-categories")
        .then(({ data: response }) => response as LogysticsCategoriesRes[]),
    enabled: !!token && enabled,
  });
};
