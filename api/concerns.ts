import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  ConcernCategoryParams,
  ConcernCategoryRes,
  ConcernConfirmRequestBody,
  ConcernConfirmTaskBody,
  ConcernRequestBody,
  ConcernRequestParams,
  ConcernRequestRes,
  ConcernRequestsParams,
} from "@/types/concerns";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const concernRequestMutation = () => {
  return useMutation({
    mutationKey: ["concerns_request_mutation"],
    mutationFn: async (body: ConcernRequestBody) => {
      const { data } = await baseApi.post("/concerns/api/v1/requests", body);
      return data;
    },
  });
};

export const concernRequestConfirmMutation = () => {
  return useMutation({
    mutationKey: ["concerns_request_mutation"],
    mutationFn: async ({ id, ...body }: ConcernConfirmRequestBody) => {
      const { data } = await baseApi.post(
        `/concerns/api/v1/requests/${id}/confirm`,
        body
      );
      return data;
    },
  });
};

export const concernTaskMutation = () => {
  return useMutation({
    mutationKey: ["concerns_task_mutation"],
    mutationFn: async ({ id, status }: ConcernConfirmTaskBody) => {
      const { data } = await baseApi.post(
        `/concerns/api/v1/requests/${id}/${status}`
      );
      return data;
    },
  });
};

export const getConcernRequests = ({
  enabled = true,
  ...params
}: ConcernRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["concerns-requests", params],
    queryFn: () =>
      baseApi
        .get("/concerns/api/v1/requests", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<ConcernRequestRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyConcernRequests = ({
  enabled = true,
  ...params
}: ConcernRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["concerns-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/concerns/api/v1/requests/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<ConcernRequestRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyConcernRequest = ({
  enabled = true,
  id,
}: ConcernRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["concerns-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/concerns/api/v1/requests/${id}`)
        .then(({ data: response }) => response as ConcernRequestRes),
    enabled: !!token && enabled,
  });
};

export const getConcernCategories = ({
  enabled = true,
}: ConcernCategoryParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["concerns-categories"],
    queryFn: () =>
      baseApi
        .get("/concerns/api/v1/categories")
        .then(({ data: response }) => response as ConcernCategoryRes[]),
    enabled: !!token && enabled,
  });
};
