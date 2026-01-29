import useAuthStore from "@/store/auth";
import { DistrictsParams, RegionsParams, RegionsRes } from "@/types/regions";
import { useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const useRegions = ({ enabled = true, ...params }: RegionsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["regions", params],
    queryFn: () =>
      baseApi
        .get<RegionsRes[]>("/base/api/v1/regions", { params })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const useDistricts = ({
  enabled = true,
  ...params
}: DistrictsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["districts", params],
    queryFn: () =>
      baseApi
        .get<RegionsRes[]>("/base/api/v1/districts", { params })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
