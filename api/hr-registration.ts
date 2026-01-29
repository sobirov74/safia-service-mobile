import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  HrPositionsParams,
  HrPositionsRes,
  HrRequestBody,
  HrRequestRes,
  HrTimeSlotsRes,
} from "@/types/hr-registration";
import { ItRequestParams } from "@/types/it";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getHrPositions = ({
  enabled = true,
  ...params
}: HrPositionsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-registration-positions", params],
    queryFn: () =>
      baseApi
        .get("/hr/api/v1/hr-positions", { params })
        .then(({ data: response }) => response as HrPositionsRes[]),
    enabled: !!token && enabled,
  });
};

export const hrRequestMutation = () => {
  return useMutation({
    mutationKey: ["hr_request_request_mutation"],
    mutationFn: async (body: HrRequestBody) => {
      const { data } = await baseApi.post(
        "/hr/api/v1/hr-requests/mobile",
        body
      );
      return data as HrRequestRes;
    },
  });
};

export const getHrTimeSlots = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-registration-time-slots"],
    queryFn: () =>
      baseApi
        .get("/hr/api/v1/hr/available-slots")
        .then(({ data: response }) => response as HrTimeSlotsRes[]),
    enabled: !!token && enabled,
  });
};

export const getMyHrRequests = ({ enabled = true, ...params }: any) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/hr/api/v1/hr-requests/mobile/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<HrRequestRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyHrRequest = ({ enabled = true, id }: ItRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["hr-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/hr/api/v1/hr-requests/mobile/my/${id}`)
        .then(({ data: response }) => response as HrRequestRes),
    enabled: !!token && enabled,
  });
};
