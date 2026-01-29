import { BasePaginateParams } from "./base";

export interface MarketingRequestBody {
  branch_id: string;
  branch_name: string;
  description: string;
  extra_phone: string;
  category_id: string;
  deadline: string;
  files: string[];
}
export interface MarketingRequestParams {
  enabled?: boolean;
  id: string;
}
export interface MarketingRequestRes {
  branch_id: string;
  request_num: number;
  branch_name: string;
  description: string;
  extra_phone: string;
  category_id: string;
  id: string;
  status: number;
  created_at: string;
  client_name: string;
  finished_at: string;
  started_at: string;
}
export interface MarketingRequestsParams extends BasePaginateParams {
  is_active?: number;
  created_at?: string;
}
export interface MarketingRequestsRes {
  branch_id: string;
  branch_name: string;
  description: string;
  extra_phone: string;
  category_id: string;
  status: number;
  id: string;
}
export interface MarketingDepartmentsRes {
  name: string;
  chat_id: string;
  status: number;
  country_id: string;
  id: string;
  created_at: string;
}

export interface MarketingCategoriesRes {
  name: string;
  department_id: string;
  status: number;
  id: string;
  deadline_start_from?: "auto_on_created" | "on_confirm" | "in_app";
}

export interface MarketingCategoriesParams {
  name?: string;
  department_id?: string;
  country_id?: string;
  status?: number;
  id?: string;
  enabled?: boolean;
}
