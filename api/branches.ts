import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  AddressByLatParams,
  BranchParams,
  BranchRes,
  BranchesRes,
  GeocoderTypes,
} from "@/types/branch";
import { geocoderApiKey } from "@/utils/vars";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import baseApi from "./base_api";

export const deletebranchMutation = () => {
  return useMutation({
    mutationKey: ["branchs_delete_mutation"],
    mutationFn: async (params: { id: string }) => {
      const { data } = await baseApi.delete("/branchs", { params });
      return data;
    },
  });
};

export const getBranches = ({ enabled = true, ...params }: BranchParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["branches", params],
    queryFn: () =>
      baseApi
        .get("/base/api/v1/iiko/branches", { params })
        .then(({ data: response }) => response as BasePaginateRes<BranchesRes>),
    enabled: !!token && enabled,
  });
};

export const getBranch = ({
  enabled = true,
  id,
}: {
  id: string;
  enabled?: boolean;
}) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["branchs", id],
    queryFn: () =>
      baseApi
        .get(`/base/api/v1/iiko/branches/${id}/full`)
        .then(({ data: response }) => response as BranchRes),
    enabled: !!token && enabled,
  });
};

export const useYandexGeocoder = ({
  enabled = true,
  geocode,
  uri,
}: AddressByLatParams) => {
  return useQuery({
    queryKey: ["get_addresses_by_lat", geocode, uri],
    queryFn: () => {
      return axios
        .get(
          `https://geocode-maps.yandex.ru/1.x/?apikey=${
            geocoderApiKey
          }&geocode=${geocode?.join(",")}&format=json&lang=uz`,
          { params: { uri } },
        )
        .then(({ data }: GeocoderTypes) => {
          const geocodeResult: { name: string } =
            data?.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject;
          const request =
            data?.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject?.Point?.pos?.split(
              " ",
            );
          const district =
            data?.response?.GeoObjectCollection?.featureMember?.find(
              (element) => element.GeoObject?.name?.includes("tuman") || false,
            )?.GeoObject?.name || "";
          // const district =
          //   data?.response?.GeoObjectCollection?.featureMember?.[2]?.GeoObject
          //     ?.metaDataProperty?.GeocoderMetaData?.AddressDetails?.Country
          //     ?.AdministrativeArea?.Locality?.DependentLocality
          //     ?.DependentLocalityName;
          return {
            name: geocodeResult?.name,
            district,
            coords: !!uri ? request : geocode,
          };
        });
    },
    enabled,
  });
};
