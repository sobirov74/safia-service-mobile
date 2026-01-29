import { RequestStatus } from "@/utils/statuses";
import { BasePaginateParams, FilesRes, LogsRes } from "./base";

export interface ArsRetailRequestBody {
  category_id: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  product_name: string;
  files: string[];
  description: string;
}

export interface ArsRetailRequestUpdateBody {
  category_id?: string;
  branch_id?: string;
  extra_phone?: string;
  master_id?: string;
  master_name?: string;
  photo_report?: string;
  comment_report?: string;
  status?: RequestStatus;
  description?: string;
  deadline?: string;
  deny_reason?: string;
  id?: string;
}

export interface ArsRetailCategoryRes {
  id: string;
  name: string;
  is_urgent: number;
  is_active: number;
  is_child: number;
  country_id: string;
  parent_id: string;
  deadline_hours: number;
  created_at: string;
  updated_at: string;
}

export interface ArsRetailRequestParams extends BasePaginateParams {
  branch_id?: string;
  category_id?: string;
  request_num?: number;
  is_active?: number;
  client_name?: string;
  master_name?: string;
  country_id?: string;
  finished_at?: string;
  created_at?: string;
}

export interface ArsRetailRequestsRes {
  id: string;
  request_num: number;
  client_name: string;
  branch_name: string;
  category?: ArsRetailCategoryRes;
  master_name: string;
  logs?: LogsRes[];
  status: number;
  extra_phone: string;
  created_at: string;
  cancelled_at: string;
  finished_at: string;
}

export interface ArsRetailRequestRes {
  id: string;
  request_num: number;
  client_name: string;
  category_id: string;
  branch_id: string;
  branch_name: string;
  client_phone: string;
  extra_phone: string;
  logs?: LogsRes[];
  files?: FilesRes[];
  category?: ArsRetailCategoryRes;
  products?: {
    id: string;
    name: string;
    price: number;
    total_price: number;
    image: string;
    is_active: number;
  }[];

  master_name: string;
  photo_report: string;
  status: number;
  description: string;
  deadline: string;
  created_at: string;
  updated_at: string;
  cancelled_at: string;
  delayed_at: string;
  finished_at: string;
}
