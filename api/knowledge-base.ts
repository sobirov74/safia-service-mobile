import useAuthStore from "@/store/auth";
import { useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export interface KnowledgeRes {
  name: string;
  description: string;
  file_urls: string[];
  country_id: string;
  id: string;
  status: 0;
  created_at: string;
  updated_at: string;
}

interface KnowledgeParams {
  enabled?: boolean;
  status?: number;
}

export const getKnowledge = ({
  enabled = true,
  ...params
}: KnowledgeParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["knowledge-base", params],
    queryFn: () =>
      baseApi
        .get("/base/api/v1/knowledge-base", { params })
        .then(({ data: response }) => response as KnowledgeRes[]),
    enabled: !!token && enabled,
  });
};
