import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  InventoryCategoryParams,
  InventoryCategoryRes,
  InventoryProductParams,
  InventoryProductRes,
  InventoryRequestBody,
  InventoryRequestParams,
  InventoryRequestRes,
  InventoryUpdateRequestBody,
  InvRequestParams,
} from "@/types/inventory";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getInvRetailCategories = ({
  enabled = true,
  ...params
}: InventoryCategoryParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["inventory-retail-categories", params],
    queryFn: () =>
      baseApi
        .get("/inventory/api/v1/retail/categories", { params })
        .then(({ data: response }) => response as InventoryCategoryRes[]),
    enabled: !!token && enabled,
  });
};

export const getInvRetailProducts = ({
  enabled = true,
  ...params
}: InventoryProductParams) => {
  const { token } = useAuthStore();

  return useQuery({
    queryKey: ["inventory-retail-products", params],
    queryFn: () =>
      baseApi
        .get("/inventory/api/v1/retail/products", { params })
        .then<BasePaginateRes<InventoryProductRes>>(
          ({ data: response }) => response
        ),
    enabled: !!token && enabled,
  });
};

export const invRetailRequestMutation = () => {
  return useMutation({
    mutationKey: ["inventory_retail_request_mutation"],
    mutationFn: async (body: InventoryRequestBody) => {
      const { data } = await baseApi.post(
        "/inventory/api/v1/retail/requests/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyInvRetailRequests = ({
  enabled = true,
  ...params
}: InventoryRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["inv-retail-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/inventory/api/v1/retail/requests/mobile/my", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<InventoryRequestRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyInvRetailRequest = ({
  enabled = true,
  id,
}: InvRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["inv-retail-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/inventory/api/v1/retail/requests/mobile/my/${id}`)
        .then(({ data: response }) => response as InventoryRequestRes),
    enabled: !!token && enabled,
  });
};
// ============= FACTORY ========================

export const getInvFactoryCategories = ({
  enabled = true,
  ...params
}: InventoryCategoryParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["inventory-factory-categories", params],
    queryFn: () =>
      baseApi
        .get("/inventory/api/v1/factory/categories", { params })
        .then(({ data: response }) => response as InventoryCategoryRes[]),
    enabled: !!token && enabled,
  });
};

export const getInvFactoryProducts = ({
  enabled = true,
  ...params
}: InventoryProductParams) => {
  const { token } = useAuthStore();

  return useQuery({
    queryKey: ["inventory-factory-products", params],
    queryFn: () =>
      baseApi
        .get("/inventory/api/v1/factory/products", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<InventoryProductRes>
        ),
    enabled: !!token && enabled,
  });
};

export const invFactoryRequestMutation = () => {
  return useMutation({
    mutationKey: ["inventory_factory_request_mutation"],
    mutationFn: async (body: InventoryRequestBody) => {
      const { data } = await baseApi.post(
        "/inventory/api/v1/factory/requests/mobile",
        body
      );
      return data;
    },
  });
};

export const invFactoryUpdateRequestMutation = () => {
  return useMutation({
    mutationKey: ["inventory_factory_update_request_mutation"],
    mutationFn: async ({ id, ...body }: InventoryUpdateRequestBody) => {
      const { data } = await baseApi.post(
        `/inventory/api/v1/factory/requests/${id}`,
        body
      );
      return data;
    },
  });
};

export const invRetailUpdateRequestMutation = () => {
  return useMutation({
    mutationKey: ["inventory_retail_update_request_mutation"],
    mutationFn: async ({ id, ...body }: InventoryUpdateRequestBody) => {
      const { data } = await baseApi.post(
        `/inventory/api/v1/retail/requests/${id}`,
        body
      );
      return data;
    },
  });
};

export const getMyInvFactoryRequests = ({
  enabled = true,
  ...params
}: InventoryRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["inv-factory-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/inventory/api/v1/factory/requests/mobile/my", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<InventoryRequestRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyInvFactoryRequest = ({
  enabled = true,
  id,
}: InvRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["inv-factory-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/inventory/api/v1/factory/requests/mobile/my/${id}`)
        .then(({ data: response }) => response as InventoryRequestRes),
    enabled: !!token && enabled,
  });
};
