import useAuthStore from "@/store/auth";
import {
  AddRequestsCountRes,
  AllRequestLocations,
  AllRequestRes,
  AllRequestSearchRes,
  AllRequstCountParams,
  AllRequstParams,
  AllRequstSearchParams,
  AllRequstsParams,
  ItCommentsBody,
  MasterRequstParams,
  UpdateRequestBody,
} from "@/types/all-requests";
import { BasePaginateRes } from "@/types/base";
import { Times } from "@/utils/times";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getAllMyRequests = ({
  enabled = true,
  url,
  ...params
}: AllRequstsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["all-my-requests", params, url],
    queryFn: () =>
      baseApi
        .get(url, { params })
        .then(({ data: response }) => response as BasePaginateRes<any>),
    enabled: !!token && enabled,
  });
};

export const getAllMyRequestsCount = ({
  enabled = true,
  url,
  ...params
}: AllRequstCountParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["all-my-requests-count"],
    queryFn: () =>
      baseApi
        .get(url, { params })
        .then(({ data: response }) => response as AddRequestsCountRes),
    enabled: !!token && enabled && !!url,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    staleTime: Times.SECOND * 10,
    gcTime: Times.SECOND * 10,
  });
};

export const allRequestMutation = () => {
  return useMutation({
    mutationKey: ["all_request_mutation"],
    mutationFn: async ({ id, url, ...body }: UpdateRequestBody) => {
      const { data } = await baseApi.put(`${url}/${id}`, body);
      return data;
    },
  });
};

export const commentMutation = () => {
  return useMutation({
    mutationKey: ["all_comment_mutation"],
    mutationFn: async ({ url, ...body }: ItCommentsBody) => {
      const { data } = await baseApi.post(`${url}`, body);
      return data;
    },
  });
};

export const getMasterRequests = ({
  enabled = true,
  url,
  ...params
}: MasterRequstParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["all-master-requests", params, url],
    queryFn: () =>
      baseApi
        .get(url, { params })
        .then(({ data: response }) => response as AllRequestLocations[]),
    enabled: !!token && enabled,
  });
};

export const getMasterRequest = ({
  enabled = true,
  url,
  id,
  ...params
}: AllRequstParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["all-master-request", params, url, id],
    queryFn: () =>
      baseApi
        .get(`${url}/${id}`, { params })
        .then(({ data: response }) => response as AllRequestRes),
    enabled: !!token && enabled,
  });
};

export const useMasterRequestSearch = ({
  enabled = true,
  url,
  ...params
}: AllRequstSearchParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["all-master-request-search", params, url],
    queryFn: () =>
      baseApi
        .get<AllRequestSearchRes[]>(`${url}`, { params })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
