// /it/api/v1/categories

import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import { BranchParams } from "@/types/branch";
import {
  ItCategoriesRes,
  ItRequestBody,
  ItRequestParams,
  ItRequestRes,
  ItRequestsParams,
  ItRequestsRes,
  ItTasksParams,
  ItTasksRes,
  ItUpdateRequestBody,
} from "@/types/it";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getItCategories = ({
  enabled = true,
  ...params
}: BranchParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["it-categories", params],
    queryFn: () =>
      baseApi
        .get("/it/api/v1/categories", { params })
        .then(({ data: response }) => response as ItCategoriesRes[]),
    enabled: !!token && enabled,
  });
};

export const itRequestMutation = () => {
  return useMutation({
    mutationKey: ["it_request_mutation"],
    mutationFn: async (body: ItRequestBody) => {
      const { data } = await baseApi.post("/it/api/v1/requests/mobile", body);
      return data;
    },
  });
};

export const itUpdateRequestMutation = () => {
  return useMutation({
    mutationKey: ["it_update_request_mutation"],
    mutationFn: async ({ id, ...body }: ItUpdateRequestBody) => {
      const { data } = await baseApi.post(`/it/api/v1/requests/${id}`, body);
      return data;
    },
  });
};

export const getMyItRequests = ({
  enabled = true,
  ...params
}: ItRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["it-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/it/api/v1/requests/mobile/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<ItRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyItRequestLocations = ({
  enabled = true,
  ...params
}: ItRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["it-my-request-locations", params],
    queryFn: () =>
      baseApi
        .get("/it/api/v1/requests/master/locations", { params })
        .then(({ data: response }) => response as ItRequestsRes[]),
    enabled: !!token && enabled,
  });
};

export const getMyItRequest = ({ enabled = true, id }: ItRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["it-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/it/api/v1/requests/my/${id}`)
        .then(({ data: response }) => response as ItRequestRes),
    enabled: !!token && enabled,
  });
};

export const getItTask = ({ enabled = true, id }: ItRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["it-my-task", id],
    queryFn: () =>
      baseApi
        .get(`/it/api/v1/tasks/${id}`)
        .then(({ data: response }) => response as ItRequestRes),
    enabled: !!token && enabled,
  });
};

export const getItTasks = ({ enabled = true, ...params }: ItTasksParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["it-my-tasks", params],
    queryFn: () =>
      baseApi
        .get("/it/api/v1/tasks/", { params })
        .then(({ data: response }) => response as BasePaginateRes<ItTasksRes>),
    enabled: !!token && enabled,
  });
};
