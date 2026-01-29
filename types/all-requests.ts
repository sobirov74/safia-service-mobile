import { BasePaginateParams, FilesRes, LogsRes } from "./base";
import { ItCategoriesRes } from "./it";

export interface AllRequstsParams extends BasePaginateParams {
  url: string;
  is_active?: number;
}

export interface AllRequstCountParams {
  url: string;
  enabled?: boolean;
  master_id: string;
}

export interface AddRequestsCountRes {
  active_requests: number;
  delayed_requests: number;
  last_14_day_requests: number;

  active_tasks?: number;
  delayed_tasks?: number;
  last_14_day_tasks?: number;
}

export interface AllRequstParams {
  url: string;
  id: string;
  enabled?: boolean;
}

export interface AllRequstSearchParams {
  url: string;
  search?: string;
  master_id?: string;
  enabled?: boolean;
}

export type RequestOrderBy = "created_at" | "deadline" | "is_urgent";
export enum RequestFilters {
  last_14_days = "last_14_days",
  delayed = "delayed",
  is_active = "is_active",
  all = "all",
}

export interface MasterRequstParams extends BasePaginateParams {
  url: string;
  filter?: RequestFilters;
  order_by?: RequestOrderBy;
  master_id?: string;
  status?: number;
}

export interface AllRequestLocations {
  category_id?: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  id: string;
  request_num: number;
  category?: ItCategoriesRes;
  status: number;
  master_id: string;
  master_name: string;
  deadline: string;
  created_at: string;
  finished_at: string;
  client_id: string;
  client_name: string;
  latitude: number;
  longitude: number;
}

export interface AllRequestRes {
  category_id?: string;
  product_name?: string;
  branch_id: string;
  branch_name: string;
  extra_phone?: string;
  description: string;
  latitude?: number;
  longitude?: number;
  id: string;
  request_num?: number;
  status?: number;
  number?: number;
  master_id?: string;
  master_name?: string;
  photo_report?: string;
  deadline?: string;
  created_at?: string;
  finished_at?: string;
  delayed_at?: string;
  cancelled_at?: string;
  created_by_name?: string;
  category?: ItCategoriesRes;
  expense?: {
    status: number;
    comment: string;
    product?: {
      name: string;
      country_id: string;
      id: string;
    };
    amount: number;
  }[];
  log?: LogsRes[];
  files?: FilesRes[];
  file?: FilesRes[];
  client_id?: string;
  client_name?: string;
  comment?: {
    user_id: string;
    user_name: string;
    request_id: string;
    photo: string;
    comment: string;
    created_at: string;
    updated_at: string;
  }[];
}

export interface UpdateRequestBody {
  status?: number;
  category_id?: string;
  branch_id?: string;
  branch_name?: string;
  master_id?: string;
  master_name?: string;
  deadline?: string;
  photo_report?: string;
  comment_report?: string;
  id: string;
  url: string;
}

export interface ItCommentsBody {
  request_id: string;
  photo?: string;
  comment?: string;
  url: string;
}

export interface AllRequestSearchRes {
  category_id: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  country_id: string;
  id: string;
  request_num: number;
  category?: {
    country_name: string;
    name: string;
    country_id: string;
    is_active: number;
    deadline_hours: number;
    is_urgent: number;
    parent_id: string;
  };
  status: number;
  master_id: string;
  master_name: string;
  deadline: string;
  created_at: string;
  finished_at: string;
  client_id: string;
  client_name: string;
  latitude: number;
  longitude: number;
}
