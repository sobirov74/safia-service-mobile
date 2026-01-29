// /marketing/api/v1/truck-requests/mobile

import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  DispatchPositionParams,
  DispatchPositionRes,
  DispatchRateBody,
  DispatchRequestParams,
  DispatchRequestsBody,
  DispatchRequestsParams,
  DispatchRequestsRes,
  UpdateDispatchRequestsBody,
} from "@/types/dispatches";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const dispatchRequestMutation = () => {
  return useMutation({
    mutationKey: ["dispatches_request_mutation"],
    mutationFn: async (body: DispatchRequestsBody) => {
      const { data } = await baseApi.post("/dispatch/api/v1/tickets/", body);
      return data;
    },
  });
};

export const useUpdateDispatchRequestMutation = () => {
  return useMutation({
    mutationKey: ["update_dispatches_request_mutation"],
    mutationFn: async ({ id, ...body }: UpdateDispatchRequestsBody) => {
      const { data } = await baseApi.put(
        `/dispatch/api/v1/tickets/${id}`,
        body,
      );
      return data;
    },
  });
};

export const dispatchRateMutation = () => {
  return useMutation({
    mutationKey: ["dispatches_rate_mutation"],
    mutationFn: async ({ id, ...body }: DispatchRateBody) => {
      const { data } = await baseApi.post(
        `/dispatch/api/v1/tickets/${id}/review`,
        body,
      );
      return data;
    },
  });
};

export const getMyDispatchesRequests = ({
  enabled = true,
  ...params
}: DispatchRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["dispatchs-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/dispatch/api/v1/tickets/", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<DispatchRequestsRes>,
        ),
    enabled: !!token && enabled,
  });
};

export const getMyDispatchesRequest = ({
  enabled = true,
  id,
}: DispatchRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["dispatches-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/dispatch/api/v1/tickets/${id}`)
        .then(({ data: response }) => response as DispatchRequestsRes),
    enabled: !!token && enabled,
  });
};

export const getDispatchPositions = ({
  enabled,
  ...params
}: DispatchPositionParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["dispatch-positions", params],
    queryFn: () =>
      baseApi
        .get("/dispatch/api/v1/positions/", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<DispatchPositionRes>,
        ),
    enabled: !!token && enabled,
  });
};
