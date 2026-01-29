import useAuthStore from "@/store/auth";
import {
  ArsFactoryCategoryRes,
  ArsFactoryRequestBody,
  ArsFactoryRequestParams,
  ArsFactoryRequestRes,
  ArsFactoryRequestsRes,
  ArsFactoryRequestUpdateBody,
} from "@/types/ars-factory";
import { BasePaginateRes } from "@/types/base";
import { BranchParams } from "@/types/branch";
import { ItRequestParams } from "@/types/it";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getArsFactoryCategories = ({
  enabled = true,
  ...params
}: BranchParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ars-factory-categories", params],
    queryFn: () =>
      baseApi
        .get("/arc/api/v1/categories/factory", { params })
        .then(({ data: response }) => response as ArsFactoryCategoryRes[]),
    enabled: !!token && enabled,
  });
};

export const arsFactoryRequestMutation = () => {
  return useMutation({
    mutationKey: ["ars-factory_request_mutation"],
    mutationFn: async (body: ArsFactoryRequestBody) => {
      const { data } = await baseApi.post(
        "/arc/api/v1/requests/factory/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyArsFactoryRequests = ({
  enabled = true,
  ...params
}: ArsFactoryRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ars-factory-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/arc/api/v1/requests/factory/mobile/my", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<ArsFactoryRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyArsFactoryRequest = ({
  enabled = true,
  id,
}: ItRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ars-factory-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/arc/api/v1/requests/factory/mobile/my/${id}`)
        .then(({ data: response }) => response as ArsFactoryRequestRes),
    enabled: !!token && enabled,
  });
};

export const arsFactoryRequestUpdateMutation = () => {
  return useMutation({
    mutationKey: ["ars_factory_update_request_mutation"],
    mutationFn: async ({ id, ...body }: ArsFactoryRequestUpdateBody) => {
      const { data } = await baseApi.put(
        `/arc/api/v1/requests/factory/${id}`,
        body
      );
      return data;
    },
  });
};
