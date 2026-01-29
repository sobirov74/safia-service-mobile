import useAuthStore from "@/store/auth";
import {
  ArsRetailCategoryRes,
  ArsRetailRequestBody,
  ArsRetailRequestParams,
  ArsRetailRequestRes,
  ArsRetailRequestsRes,
  ArsRetailRequestUpdateBody,
} from "@/types/ars-retail";
import { BasePaginateRes } from "@/types/base";
import { BranchParams } from "@/types/branch";
import { ItRequestParams } from "@/types/it";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getArsRetailCategories = ({
  enabled = true,
  ...params
}: BranchParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ars-retail-categories", params],
    queryFn: () =>
      baseApi
        .get("/arc/api/v1/categories/retail", { params })
        .then(({ data: response }) => response as ArsRetailCategoryRes[]),
    enabled: !!token && enabled,
  });
};

export const arsRetailRequestMutation = () => {
  return useMutation({
    mutationKey: ["ars-retail_request_mutation"],
    mutationFn: async (body: ArsRetailRequestBody) => {
      const { data } = await baseApi.post(
        "/arc/api/v1/requests/retail/mobile",
        body
      );
      return data;
    },
  });
};

export const arsRetailRequestUpdateMutation = () => {
  return useMutation({
    mutationKey: ["ars_retail_update_request_mutation"],
    mutationFn: async ({ id, ...body }: ArsRetailRequestUpdateBody) => {
      const { data } = await baseApi.put(
        `/arc/api/v1/requests/retail/${id}`,
        body
      );
      return data;
    },
  });
};

export const getMyArsRetailRequests = ({
  enabled = true,
  ...params
}: ArsRetailRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ars-retail-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/arc/api/v1/requests/retail/mobile/my", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<ArsRetailRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyArsRetailRequest = ({
  enabled = true,
  id,
}: ItRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ars-retail-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/arc/api/v1/requests/retail/mobile/my/${id}`)
        .then(({ data: response }) => response as ArsRetailRequestRes),
    enabled: !!token && enabled,
  });
};
