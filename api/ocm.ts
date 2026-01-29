// /marketing/api/v1/truck-requests/mobile

import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  OcmCategoryParams,
  OcmCategoryRes,
  OcmRequestBody,
  OcmRequestParams,
  OcmRequestRes,
  OcmRequestsParams,
  OcmRequestsRes,
} from "@/types/ocm";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const ocmRequestMutation = () => {
  return useMutation({
    mutationKey: ["ocm_request_mutation"],
    mutationFn: async (body: OcmRequestBody) => {
      const { data } = await baseApi.post("/ocm/api/v1/requests", body);
      return data;
    },
  });
};

export const getMyOcmRequests = ({
  enabled = true,
  ...params
}: OcmRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ocm-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/ocm/api/v1/requests", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<OcmRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyOcmRequest = ({ enabled = true, id }: OcmRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ocm-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/ocm/api/v1/requests/${id}`)
        .then(({ data: response }) => response as OcmRequestRes),
    enabled: !!token && enabled,
  });
};

export const getOcmCategories = ({
  enabled = true,
  ...params
}: OcmCategoryParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ocm-categories", params.parent_id],
    queryFn: () =>
      baseApi
        .get<BasePaginateRes<OcmCategoryRes>>("/ocm/api/v1/categories", {
          params,
        })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
