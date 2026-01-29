import { RequestStatus } from "@/utils/statuses";
import { BasePaginateParams } from "./base";

export interface DispatchPositionRes {
  id: string;
  name: string;
  is_active: boolean;
  is_deleted: boolean;
  country_id: string;
  created_at: string;
  updated_at: string;
}

export interface DispatchPositionParams extends BasePaginateParams {
  is_active?: boolean;
  country_id?: string;
  search?: string;
  sort_by?: string;
  sort_order?: "asc" | "desc";
}

export interface DispatchRequestsParams extends BasePaginateParams {
  is_active?: boolean;
  country_id?: string;
  search?: string;
  sort_by?:
    | "id"
    | "request_num"
    | "client_name"
    | "status"
    | "work_day"
    | "created_at"
    | "updated_at";
  sort_order?: "asc" | "desc";
  status?: number;
  user_id?: string;
  branch_id?: string;
}

export interface DispatchRequestParams {
  enabled?: boolean;
  id?: string;
}

export interface DispatchRequestsRes {
  id: string;
  request_num: number;
  client_name: string;
  client_phone: string;
  client_id: string;
  description: string;
  work_day: string;
  photo: string;
  shift: number;
  status: number;
  branch_id: string;
  branch_name: string;
  rating: number;
  rating_comment: string;
  finished_at: string;
  employee_id: string;
  position_id: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  employee?: {
    id: string;
    name: string;
    phone_number: string;
    is_active: boolean;
  };
  position?: DispatchPositionRes;
}

export interface DispatchRateBody {
  rating: number;
  rating_comment?: string;
  id: string;
}
export interface DispatchRequestsBody {
  client_name: string;
  client_phone: string;
  client_id: string;
  description: string;
  work_day?: string;
  photo?: string;
  shift: number;
  branch_id: string;
  branch_name: string;
  position_id?: string;
  status?: RequestStatus;
}
export interface UpdateDispatchRequestsBody {
  id: string;
  status?: RequestStatus;
}
