import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  MarketingCategoriesParams,
  MarketingCategoriesRes,
  MarketingDepartmentsRes,
  MarketingRequestBody,
  MarketingRequestParams,
  MarketingRequestRes,
  MarketingRequestsParams,
  MarketingRequestsRes,
} from "@/types/marketing";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const marketingRequestMutation = () => {
  return useMutation({
    mutationKey: ["marketing_request_mutation"],
    mutationFn: async (body: MarketingRequestBody) => {
      const { data } = await baseApi.post(
        "/marketing/api/v1/marketing-requests/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyMarketingRequests = ({
  enabled = true,
  ...params
}: MarketingRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["marketing-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/marketing/api/v1/marketing-requests/mobile/my", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<MarketingRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMarketingDepartments = ({
  enabled = true,
  ...params
}: MarketingRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["marketing-departments", params],
    queryFn: () =>
      baseApi
        .get("/marketing/api/v1/marketing-departments", { params })
        .then(({ data: response }) => response as MarketingDepartmentsRes[]),
    enabled: !!token && enabled,
  });
};

export const getMarketingCategories = ({
  enabled = true,
  ...params
}: MarketingCategoriesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["marketing-categories", params],
    queryFn: () =>
      baseApi
        .get("/marketing/api/v1/marketing-categories", { params })
        .then(({ data: response }) => response as MarketingCategoriesRes[]),
    enabled: !!token && enabled,
  });
};

export const getMyMarketingRequest = ({
  enabled = true,
  id,
}: MarketingRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["marketing-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/marketing/api/v1/marketing-requests/mobile/my/${id}`)
        .then(({ data: response }) => response as MarketingRequestRes),
    enabled: !!token && enabled,
  });
};
