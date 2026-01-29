import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  CoinRequestBody,
  CoinRequestParams,
  CoinRequestRes,
  CoinRequestsParams,
  CoinRequestsRes,
} from "@/types/coins";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const coinRequestMutation = () => {
  return useMutation({
    mutationKey: ["coins_request_mutation"],
    mutationFn: async (body: CoinRequestBody) => {
      const { data } = await baseApi.post(
        "/marketing/api/v1/coin-requests/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyCoinRequests = ({
  enabled = true,
  ...params
}: CoinRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["coins-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/marketing/api/v1/coin-requests/mobile/my", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<CoinRequestsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyCoinRequest = ({ enabled = true, id }: CoinRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["coins-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/marketing/api/v1/coin-requests/mobile/my/${id}`)
        .then(({ data: response }) => response as CoinRequestRes),
    enabled: !!token && enabled,
  });
};
