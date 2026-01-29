import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  DailyTaskOneParams,
  DailyTaskParams,
  DailyTaskRes,
  DailyTasksRes,
  DailyTaskTypesParams,
  FeedbackArchieveBody,
  FeedbackArchieveItemsParams,
  FeedbackArchieveItemsRes,
  FeedbackArchieveParams,
  FeedbackArchieveRes,
  FeedbackArchievesRes,
  FeedbackNewParams,
  FeedbackNewRatingParams,
  FeedbackNewRatingRes,
  FeedbackNewRes,
  FeedbackTopMinusesParams,
  FeedbackTopMinusesResultsParams,
  FeedbackTopMinusesResultsRes,
  RatingParams,
  RatingRes,
  TaskBody,
  TaskerMainResultsParams,
  TaskerMainResultsRes,
  TaskerTypesRes,
  TopMinusesRes,
} from "@/types/tasker";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const taskMutation = () => {
  return useMutation({
    mutationKey: ["tasker_task_mutation"],
    mutationFn: async ({ sphere = "retail", ...body }: TaskBody) => {
      const { data } = await baseApi.post(
        `/tasker/api/v1/${sphere}/results`,
        body
      );
      return data;
    },
  });
};

export const getDailyCheckLists = ({
  enabled = true,
  ...params
}: DailyTaskParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["daily-check-lists", params],
    queryFn: () =>
      baseApi
        .get("/tasker/api/v1/mobile/daily/check-lists", { params })
        .then(({ data: response }) => response as DailyTasksRes[]),
    enabled: !!token && enabled,
  });
};

export const getDailyCheckList = ({
  enabled = true,
  id,
  ...params
}: DailyTaskOneParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["daily-check", id, params],
    queryFn: () =>
      baseApi
        .get(`/tasker/api/v1/mobile/check-lists/${id}`, { params })
        .then(({ data: response }) => response as DailyTaskRes),
    enabled: !!token && enabled,
  });
};

export const getTaskerTypes = ({
  enabled = true,
  sphere = "retail",
  ...params
}: DailyTaskTypesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["task-types", params],
    queryFn: () =>
      baseApi
        .get(`/tasker/api/v1/${sphere}/task-types`, {
          params: { ...params, in_mobile: true },
        })
        .then(({ data: response }) => response as TaskerTypesRes[]),
    enabled: !!token && enabled,
  });
};

export const getBranchRatings = ({
  enabled = true,
  sphere = "retail",
  ...params
}: RatingParams) => {
  const { token } = useAuthStore();
  return useInfiniteQuery({
    queryKey: ["branch-ratings-infinite", params],
    queryFn: ({ pageParam }) =>
      baseApi
        .get(`/tasker/api/v1/${sphere}/results/branches-ratings`, {
          params: { ...params, in_mobile: true, page: pageParam },
        })
        .then(({ data: response }) => response as BasePaginateRes<RatingRes>),
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.pages ? lastPage.page + 1 : undefined,
    getPreviousPageParam: (firstPage) =>
      firstPage.page > 1 ? firstPage.page - 1 : undefined,
    initialPageParam: 1,
    enabled: !!token && enabled,
  });
};

export const getBranchRatingsAll = ({
  enabled = true,
  sphere = "retail",
  ...params
}: RatingParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["branch-ratings", params],
    queryFn: () =>
      baseApi
        .get(`/tasker/api/v1/${sphere}/results/branches-ratings`, {
          params: { ...params, in_mobile: true },
        })
        .then(({ data: response }) => response as BasePaginateRes<RatingRes>),
    enabled: !!token && enabled,
  });
};

export const getFeedbackNew = ({
  enabled = true,
  ...params
}: FeedbackNewParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-feedback-new", params],
    queryFn: () =>
      baseApi
        .get("/tasker/api/v1/mobile/results/new", {
          params,
        })
        .then(({ data: response }) => response as FeedbackNewRes),
    enabled: !!token && enabled,
  });
};

export const getFeedbackNewRatings = ({
  enabled = true,
  ...params
}: FeedbackNewRatingParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-feedback-new-ratings", params],
    queryFn: () =>
      baseApi
        .get("/tasker/api/v1/mobile/results/checklists-ratings", {
          params,
        })
        .then(({ data: response }) => response as FeedbackNewRatingRes),
    enabled: !!token && enabled,
  });
};

export const getFeedbackTopMinuses = ({
  enabled = true,
  ...params
}: FeedbackTopMinusesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-feedback-top-minuses", params],
    queryFn: () =>
      baseApi
        .get("/tasker/api/v1/mobile/results/top-minuses", {
          params,
        })
        .then(({ data: response }) => response as TopMinusesRes[]),
    enabled: !!token && enabled,
  });
};

export const getFeedbackTopMinusesResults = ({
  enabled = true,
  ...params
}: FeedbackTopMinusesResultsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-feedback-top-minuses-results", params],
    queryFn: () =>
      baseApi
        .get("/tasker/api/v1/mobile/results/task-results", {
          params,
        })
        .then(
          ({ data: response }) => response as FeedbackTopMinusesResultsRes[]
        ),
    enabled: !!token && enabled,
  });
};

export const getFeedbackArchieves = ({
  enabled = true,
  ...params
}: FeedbackTopMinusesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-feedback-archieves", params],
    queryFn: () =>
      baseApi
        .get("/tasker/api/v1/mobile/results/archive", {
          params,
        })
        .then(({ data: response }) => response as FeedbackArchievesRes),
    enabled: !!token && enabled,
  });
};

export const getFeedbackArchieveTypes = ({
  enabled = true,
  id,
  ...params
}: FeedbackArchieveParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-feedback-archieve", id, params],
    queryFn: () =>
      baseApi
        .get(`/tasker/api/v1/mobile/results/archive/checklist/${id}`, {
          params,
        })
        .then(({ data: response }) => response as FeedbackArchieveRes),
    enabled: !!token && enabled,
  });
};

export const getFeedbackArchieveItems = ({
  enabled = true,
  id,
  ...params
}: FeedbackArchieveItemsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-feedback-archieve-items", id, params],
    queryFn: () =>
      baseApi
        .get(`tasker/api/v1/mobile/results/archive/${id}`, {
          params,
        })
        .then(({ data: response }) => response as FeedbackArchieveItemsRes),
    enabled: !!token && enabled,
  });
};

export const feedbackArchieveMutation = () => {
  return useMutation({
    mutationKey: ["tasker_archieve_mutation"],
    mutationFn: async ({
      sphere = "retail",
      ...body
    }: FeedbackArchieveBody) => {
      const { data } = await baseApi.put(
        `/tasker/api/v1/${sphere}/results`,
        body
      );
      return data;
    },
  });
};

export const getTaskerMainResults = ({
  enabled = true,
  ...params
}: TaskerMainResultsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["tasker-main-results", params],
    queryFn: () =>
      baseApi
        .get("/tasker/api/v1/mobile/results/main", {
          params,
        })
        .then(({ data: response }) => response as TaskerMainResultsRes),
    enabled: !!token && enabled,
  });
};
