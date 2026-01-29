import { BasePaginateParams } from "./base";

export interface CctvRequestBody {
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  from_view_time: string;
  to_view_time: string;
  country_id: string;
  files?: string[];
}
export interface CctvRequestParams {
  id: string;
  enabled?: boolean;
}
export interface CctvRequestRes {
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  from_view_time: string;
  to_view_time: string;
  country_id: string;
  request_num: number;
  id: string;
  created_at: string;
  status: number;
}
export interface CctvRequestsParams extends BasePaginateParams {
  created_at?: string;
  is_active?: number;
}
export interface CctvRequestsRes {
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  from_view_time: string;
  to_view_time: string;
  country_id: string;
  request_num: number;
  id: string;
  created_at: string;
  status: number;
}
