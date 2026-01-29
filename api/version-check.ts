import { VersionCheckRes } from "@/types/version-check";
import { useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const AppName = "Safia Service";

export const getVersion = ({ enabled = true }) => {
  return useQuery({
    queryKey: ["version_check"],
    queryFn: () =>
      baseApi
        .get(`/base/api/v1/app-version/latest/${AppName}`)
        .then(({ data: response }) => response as VersionCheckRes),
    enabled,
  });
};
