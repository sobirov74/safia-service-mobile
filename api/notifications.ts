import useAuthStore from "@/store/auth";
import { BasePaginateParams, BasePaginateRes } from "@/types/base";
import { NotificationsLogsRes } from "@/types/notifications";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getNotificationLogs = ({
  enabled = true,
  ...params
}: BasePaginateParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["notification-logs", params],
    queryFn: () =>
      baseApi
        .get<BasePaginateRes<NotificationsLogsRes>>("/notifications/logs", {
          params,
        })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const getNotificationLogsInfinite = ({
  enabled = true,
  ...params
}: BasePaginateParams) => {
  const { token } = useAuthStore();
  return useInfiniteQuery({
    queryKey: ["notifications-infinite", params],
    queryFn: ({ pageParam }) =>
      baseApi
        .get<BasePaginateRes<NotificationsLogsRes>>("/notifications/logs", {
          params: { ...params, in_mobile: true, page: pageParam },
        })
        .then(({ data: response }) => response),
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.pages ? lastPage.page + 1 : undefined,
    getPreviousPageParam: (firstPage) =>
      firstPage.page > 1 ? firstPage.page - 1 : undefined,
    initialPageParam: 1,
    enabled: !!token && enabled,
  });
};
