import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  HrFormCategoriesParams,
  HrFormCategoriesRes,
  HrFormProductsParams,
  HrFormProductsRes,
  HrFormRequestBody,
  HrFormRequestParams,
  HrFormRequestRes,
  HrFormRequestsParams,
  HrFormRequestsRes,
  HrFormSizesRes,
} from "@/types/hr-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const hrFormRequestMutation = () => {
  return useMutation({
    mutationKey: ["hr_form_request_mutation"],
    mutationFn: async (body: HrFormRequestBody) => {
      const { data } = await baseApi.post(
        "/hr/api/v1/uniform-requests/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyHrFormRequests = ({
  enabled = true,
  ...params
}: HrFormRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-form-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/hr/api/v1/uniform-requests/mobile/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<HrFormRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyHrFormRequest = ({
  enabled = true,
  id,
}: HrFormRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-form-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/hr/api/v1/uniform-requests/mobile/my/${id}`)
        .then(({ data: response }) => response as HrFormRequestRes),
    enabled: !!token && enabled,
  });
};

export const getMyHrFormProduct = ({
  enabled = true,
  id,
}: HrFormRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-form-product", id],
    queryFn: () =>
      baseApi
        .get(`/hr/api/v1/uniform-products/${id}`)
        .then(({ data: response }) => response as HrFormProductsRes),
    enabled: !!token && enabled,
  });
};

export const getMyHrFormProducts = ({
  enabled = true,
  ...params
}: HrFormProductsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-form-products", params],
    queryFn: () =>
      baseApi
        .get("/hr/api/v1/uniform-products", { params })
        .then(({ data: response }) => response as HrFormProductsRes[]),
    enabled: !!token && enabled,
  });
};

export const getMyHrFormCategory = ({
  enabled = true,
  id,
}: HrFormRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-form-categories", id],
    queryFn: () =>
      baseApi
        .get(`/hr/api/v1/categories/${id}`)
        .then(({ data: response }) => response as HrFormCategoriesRes),
    enabled: !!token && enabled,
  });
};

export const getMyHrFormCategories = ({
  enabled = true,
  ...params
}: HrFormCategoriesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-form-category", params],
    queryFn: () =>
      baseApi
        .get("/hr/api/v1/categories", { params })
        .then(({ data: response }) => response as HrFormCategoriesRes[]),
    enabled: !!token && enabled,
  });
};

export const getHrFormSizes = ({
  enabled = true,
  ...params
}: HrFormCategoriesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-form-sizes", params],
    queryFn: () =>
      baseApi
        .get("/hr/api/v1/uniform-sizes", { params })
        .then(({ data: response }) => response as HrFormSizesRes[]),
    enabled: !!token && enabled,
  });
};
