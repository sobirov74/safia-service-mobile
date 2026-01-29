import { BasePaginateParams } from "./base";

export interface BarCategoriesRes {
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  deadline_hours: number;
  parent_id: string;
  country_id: string;
  is_child: number;
  is_active: number;
  is_urgent: number;
  id: string;
}

export interface CategoryParams extends BasePaginateParams {
  is_active?: number;
}
export interface BarRequestBody {
  description: string;
  extra_phone: string;
  branch_id: string;
  branch_name: string;
  category_id: string;
  gallery: string[];
}
export interface BarRequestParams {
  enabled?: boolean;
  id?: string;
}
export interface BarRequestRes {
  created_at: string;
  updated_at: string;
  id: string;
  comment: string;
  description: string;
  extra_phone: string;
  request_num: number;
  client_id: string;
  client_name: string;
  branch_id: string;
  branch_name: string;
  category?: BarCategoriesRes;
  status: number;
  completed_at: string;
  gallery?: {
    id: string;
    image_url: string;
  }[];
}
export interface BarRequestsParams extends BasePaginateParams {
  created_at?: string;
  is_active?: number;
}
export interface BarRequestsRes {
  created_at: string;
  updated_at: string;
  id: string;
  comment: string;
  description: string;
  extra_phone: string;
  request_num: number;
  client_id: string;
  client_name: string;
  branch_id: string;
  branch_name: string;
  category?: BarCategoriesRes;
  status: number;
  completed_at: string;
  gallery?: {
    id: string;
    image_url: string;
  }[];
}
