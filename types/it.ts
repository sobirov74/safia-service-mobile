import { RequestStatus } from "@/utils/statuses";
import { RequestFilters, RequestOrderBy } from "./all-requests";
import { BasePaginateParams, FilesRes, LogsRes } from "./base";

export interface ItcategoriesParams extends BasePaginateParams {
  country_id: string;
  parent_id?: string;
  enabled?: boolean;
}

export interface ItCategoriesRes {
  country_name: string;
  name: string;
  country_id: string;
  is_active: number;
  deadline_hours: number;
  is_urgent: number;
  parent_id: string;
  id: string;
  created_at: string;
  description: string;
  is_child: number;
}

export interface ItRequestBody {
  category_id: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  files: string[];
}

export interface ItUpdateRequestBody {
  status?: RequestStatus;
  category_id?: string;
  branch_id?: string;
  branch_name?: string;
  master_id?: string;
  master_name?: string;
  deadline?: string;
  photo_report?: string;
  comment_report?: string;
  id?: string;
}

export interface ItRequestRes {
  category_id: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  id: string;
  request_num: number;
  status: number;
  master_id: string;
  master_name: string;
  photo_report: string;
  deadline: string;
  created_at: string;
  finished_at: string;
  delayed_at: string;
  cancelled_at: string;
  category?: ItCategoriesRes;
  expense?: {
    request_id: string;
    product_id: string;
    product_name: string;
    user_id: string;
    user_name: string;
    amount: number;
    status: number;
    created: string;
    updated: string;
    comment: string;
  }[];
  log?: LogsRes[];
  file?: FilesRes[];
  client_id: string;
  client_name: string;
}
export interface ItRequestsRes {
  category_id: string;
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
  created_by_name?: string;
}

export interface ItTasksRes {
  branch_id: string;
  branch_name: string;
  master_id: string;
  master_name: string;
  description: string;
  deadline: string;
  photo_report: string;
  id: string;
  number: number;
  status: number;
  created_at: string;
  created_by: string;
  created_by_name: string;
  finished_at: string;
  delayed_at: string;
  cancelled_at: string;
  file?: FilesRes[];
}

export interface ItRequestsParams extends BasePaginateParams {
  created_at?: string;
  is_active?: number;
}

export interface ItTasksParams extends BasePaginateParams {
  master_id?: string;
  is_active?: number;
  filter?: RequestFilters;
  order_by?: RequestOrderBy;
}

export interface ItRequestParams {
  enabled?: boolean;
  id: string;
}
export interface ItTasksBody {
  status?: number;
  branch_id?: string;
  branch_name?: string;
  master_id?: string;
  master_name?: string;
  deadline?: string;
  photo_report?: string;
}
