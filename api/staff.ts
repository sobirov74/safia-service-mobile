import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  StaffCheckOrderStatus,
  StaffCheckRequestsParams,
  StaffMenuRes,
  StaffMenusParams,
  StaffMenuWeeklyRes,
  StaffRateBody,
  StaffRequestBody,
  StaffRequestParams,
  StaffRequestRes,
  StaffRequestsParams,
} from "@/types/staff";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const staffRequestMutation = () => {
  return useMutation({
    mutationKey: ["staffs_request_mutation"],
    mutationFn: async (body: StaffRequestBody) => {
      const { data } = await baseApi.post("/staff/api/v1/orders/", body);
      return data;
    },
  });
};

export const staffRateMutation = () => {
  return useMutation({
    mutationKey: ["staffs_rate_mutation"],
    mutationFn: async (body: StaffRateBody) => {
      const { data } = await baseApi.post(
        "/staff/api/v1/supplier-reviews/",
        body,
      );
      return data;
    },
  });
};

export const getStaffRequests = ({
  enabled = true,
  ...params
}: StaffRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["staffs-requests", params],
    queryFn: () =>
      baseApi
        .get("/staff/api/v1/orders/", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<StaffRequestRes>,
        ),
    enabled: !!token && enabled,
  });
};

export const useStaffCheckOrder = ({
  enabled = true,
  ...params
}: StaffCheckRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["staffs-check-requests", params],
    queryFn: () =>
      baseApi
        .get<StaffCheckOrderStatus>("/staff/api/v1/orders/check-exists", {
          params,
        })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const getMyStaffRequests = ({
  enabled = true,
  ...params
}: StaffRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["staffs-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/staff/api/v1/orders/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<StaffRequestRes>,
        ),
    enabled: !!token && enabled,
  });
};

export const getMyStaffRequest = ({
  enabled = true,
  id,
}: StaffRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["staffs-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/staff/api/v1/orders/${id}`)
        .then(({ data: response }) => response as StaffRequestRes),
    enabled: !!token && enabled,
  });
};

export const getStaffMenu = ({
  enabled = true,
  ...params
}: StaffMenusParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["staffs-menu", params],
    queryFn: () =>
      baseApi
        .get("/staff/api/v1/supplier-menus/", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<StaffMenuRes>,
        ),
    enabled: !!token && enabled,
  });
};

export const getStaffMenuWeekly = ({
  enabled = true,
  ...others
}: StaffMenusParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["staff-menu-weekly", others],
    queryFn: () =>
      baseApi
        .post<StaffMenuWeeklyRes>("/staff/api/v1/orders/weekly", others)
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
