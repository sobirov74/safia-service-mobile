import useAuthStore from "@/store/auth";
import { useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export interface NewsRes {
  title: string;
  description: string;
  file_url: string;
  country_id: string;
  id: string;
  status: 0;
  created_at: string;
  updated_at: string;
}

interface NewsParams {
  enabled?: boolean;
  status?: number;
}

export const getNews = ({ enabled = true, ...params }: NewsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["home-news", params],
    queryFn: () =>
      baseApi
        .get("/base/api/v1/news", { params })
        .then(({ data: response }) => response as NewsRes[]),
    enabled: !!token && enabled,
  });
};
