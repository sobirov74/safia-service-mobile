import useAuthStore from "@/store/auth";
import {
  QaByIdRes,
  QaCategoriesParams,
  QaCategoriesRes,
  QaParams,
  QaRes,
} from "@/types/qa";
import { useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const useQaCategories = ({
  enabled = true,
  ...params
}: QaCategoriesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["qa-categories", params],
    queryFn: () =>
      baseApi
        .get<QaCategoriesRes[]>("/base/api/v1/faq-categories", { params })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const useQa = ({ enabled = true, ...params }: QaParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["get_qa", params],
    queryFn: () =>
      baseApi
        .get<QaRes[]>("/base/api/v1/faqs", { params })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const useQaById = ({ enabled = true, id = "" }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["get_qa_by_id", id],
    queryFn: () =>
      baseApi
        .get<QaByIdRes>(`/base/api/v1/faqs/${id}`)
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
