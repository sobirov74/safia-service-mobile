import useAuthStore from "@/store/auth";
import {
  DepartmentParams,
  DepartmentRes,
  InstructionParams,
  InstructionRes,
} from "@/types/departments";
import { useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getDepartments = ({
  enabled = true,
  ...params
}: DepartmentParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["get_departments", params],
    queryFn: () =>
      baseApi
        .get("/base/api/v1/accessable/departments", { params })
        .then(({ data: response }) => response as DepartmentRes[]),
    enabled: !!token && enabled,
  });
};

export const getDepartment = ({
  enabled = true,
  id,
}: {
  enabled?: boolean;
  id: string;
}) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["get_departments", id],
    queryFn: () =>
      baseApi
        .get(`/base/api/v1/departments/${id}`)
        .then(({ data: response }) => response as DepartmentRes),
    enabled: !!token && enabled,
  });
};

export const getInstructions = ({
  enabled = true,
  ...params
}: InstructionParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["get_instructions", params],
    queryFn: () =>
      baseApi
        .get("/base/api/v1/instructions", { params })
        .then(({ data: response }) => response as InstructionRes[]),
    enabled: !!token && enabled,
  });
};

export const getReglaments = ({
  enabled = true,
  ...params
}: InstructionParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["get_reglaments", params],
    queryFn: () =>
      baseApi
        .get("/base/api/v1/reglaments", { params })
        .then(({ data: response }) => response as InstructionRes[]),
    enabled: !!token && enabled,
  });
};
