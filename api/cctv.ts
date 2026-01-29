import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  CctvRequestBody,
  CctvRequestParams,
  CctvRequestRes,
  CctvRequestsParams,
  CctvRequestsRes,
} from "@/types/cctv";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const cctvRequestMutation = () => {
  return useMutation({
    mutationKey: ["cctvs_request_mutation"],
    mutationFn: async (body: CctvRequestBody) => {
      const { data } = await baseApi.post(
        "/marketing/api/v1/video-requests/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyCctvRequests = ({
  enabled = true,
  ...params
}: CctvRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["cctv-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/marketing/api/v1/video-requests/mobile/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<CctvRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyCctvRequest = ({ enabled = true, id }: CctvRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["cctvs-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/marketing/api/v1/video-requests/mobile/my/${id}`)
        .then(({ data: response }) => response as CctvRequestRes),
    enabled: !!token && enabled,
  });
};
