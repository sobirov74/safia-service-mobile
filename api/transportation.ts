import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  TransportationDepartmentRes,
  TransportationPeriodRes,
  TransportationRequestBody,
  TransportationRequestParams,
  TransportationRequestRes,
  TransportationRequestsParams,
  TransportationRequestsRes,
  TransportationType,
} from "@/types/transportation";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const transportationRequestMutation = () => {
  return useMutation({
    mutationKey: ["transportations_request_mutation"],
    mutationFn: async (body: TransportationRequestBody) => {
      const { data } = await baseApi.post(
        "/transportation/orders/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyTransportationRequests = ({
  enabled = true,
  ...params
}: TransportationRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["transportation-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/transportation/orders/mobile/my", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<TransportationRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyTransportationRequest = ({
  enabled = true,
  id,
}: TransportationRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["transportations-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/transportation/orders/mobile/my/${id}`)
        .then(({ data: response }) => response as TransportationRequestRes),
    enabled: !!token && enabled,
  });
};

export const getTransportationTypes = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["transportations-types"],
    queryFn: () =>
      baseApi
        .get("/transportation/types")
        .then(({ data: response }) => response as TransportationType[]),
    enabled: !!token && enabled,
  });
};

export const getTransportationPeriods = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["transportations-periods"],
    queryFn: () =>
      baseApi
        .get("/transportation/periods")
        .then(({ data: response }) => response as TransportationPeriodRes[]),
    enabled: !!token && enabled,
  });
};

export const getTransportationDepartments = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["transportations-departments"],
    queryFn: () =>
      baseApi
        .get("/transportation/departments")
        .then(
          ({ data: response }) => response as TransportationDepartmentRes[]
        ),
    enabled: !!token && enabled,
  });
};
