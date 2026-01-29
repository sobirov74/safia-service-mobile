import { BasePaginateParams } from "./base";

export interface OcmRequestBody {
  category_id: string;
  client_phone: string;
  branch_id: string;
  branch_name: string;
  comment?: string;
  photos?: string[];
}
export interface OcmRequestParams {
  id: string;
  enabled?: boolean;
}
export interface OcmRequestRes {
  id: string;
  request_num: number;
  client_phone: string;
  client_name: string;
  branch_name: string;
  status: number;
  category?: OcmCategoryRes;
  created_at: string;
  client_id: string;
  client_position: string;
  branch_id: string;
  comment: string;
  photos: string[];
  deadline: string;
  logs?: {
    id: string;
    request_id: string;
    created_at: string;
    user_id: string;
    user_name: string;
    status: number;
  }[];
  updated_at: string;
}
export interface OcmRequestsParams extends BasePaginateParams {
  created_at?: string;
  is_active?: number;
}
export interface OcmRequestsRes {
  id: string;
  request_num: number;
  client_phone: string;
  client_name: string;
  branch_name: string;
  status: number;
  category?: OcmCategoryRes;
  created_at: string;
}

export interface OcmCategoryRes {
  id: string;
  name: string;
  description: string;
  parent_id: string;
  sla: string;
  is_active: boolean;
  is_child: number;
  created_at: string;
  photo_required: boolean;
  updated_at: string;
}

export interface OcmCategoryParams extends BasePaginateParams {
  is_active?: boolean;
  name?: string;
  parent_id?: string;
}
