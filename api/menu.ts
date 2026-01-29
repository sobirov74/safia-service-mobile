import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  MenuBody,
  MenuOneParams,
  MenuParams,
  MenuRes,
  MenuTypesRes,
} from "@/types/menu";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const menuRequestMutation = () => {
  return useMutation({
    mutationKey: ["menu_request_mutation"],
    mutationFn: async (body: MenuBody) => {
      const { data } = await baseApi.post(
        "/transportation/menu-orders/mobile",
        body
      );
      return data;
    },
  });
};

export const getMyMenus = ({ enabled = true, ...params }: MenuParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["menu-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/transportation/menu-orders/mobile/my", { params })
        .then(({ data: response }) => response as BasePaginateRes<MenuRes>),
    enabled: !!token && enabled,
  });
};

export const getMyMenu = ({ enabled = true, id }: MenuOneParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["menu-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/transportation/menu-orders/mobile/my/${id}`)
        .then(({ data: response }) => response as MenuRes),
    enabled: !!token && enabled,
  });
};

export const getMenuTypes = ({
  enabled = true,
  name,
}: {
  enabled?: boolean;
  name?: string;
}) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["menu-types", name],
    queryFn: () =>
      baseApi
        .get("/transportation/menu-types", { params: { name } })
        .then(({ data: response }) => response as MenuTypesRes[]),
    enabled: !!token && enabled,
  });
};
