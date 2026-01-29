import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  TrainingBody,
  TrainingOneParams,
  TrainingParams,
  TrainingRes,
  TrainingTypesParams,
  TrainingTypesRes,
} from "@/types/training";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const trainingRequestMutation = () => {
  return useMutation({
    mutationKey: ["training_request_mutation"],
    mutationFn: async (body: TrainingBody) => {
      const { data } = await baseApi.post(
        "/video-revision/training-requests/",
        body
      );
      return data;
    },
  });
};

export const getMyTrainings = ({
  enabled = true,
  ...params
}: TrainingParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["training-my-requests", params],
    queryFn: () =>
      baseApi
        .get("/video-revision/training-requests/my", { params })
        .then(({ data: response }) => response as BasePaginateRes<TrainingRes>),
    enabled: !!token && enabled,
  });
};

export const getMyTraining = ({ enabled = true, id }: TrainingOneParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["training-my-request", id],
    queryFn: () =>
      baseApi
        .get(`/video-revision/training-requests/${id}`)
        .then(({ data: response }) => response as TrainingRes),
    enabled: !!token && enabled,
  });
};

export const getTrainingTypes = ({
  enabled = true,
  ...params
}: TrainingTypesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["training-types", params],
    queryFn: () =>
      baseApi
        .get("/video-revision/training-types/", { params })
        .then(
          ({ data: response }) => response as BasePaginateRes<TrainingTypesRes>
        ),
    enabled: !!token && enabled,
  });
};
