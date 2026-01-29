import { BasePaginateParams } from "./base";

export interface LogysticsRequestBody {
  branch_id: string;
  branch_name: string;
  category_id: string;
  weight?: string;
  description: string;
  from_location: string;
  from_location_url?: string;
  to_location: string;
  to_location_url?: string;
  extra_phone: string;
  files: string[];
}
export interface LogysticsRequestParams {
  enabled?: boolean;
  id: string;
}
export interface LogysticsRequestRes {
  branch_id: string;
  branch_name: string;
  category_id: string;
  weight: string;
  description: string;
  from_location: string;
  to_location: string;
  id: string;
  created_at: string;
  truck_id: string;
  request_num: number;
}
export interface LogysticsRequestsParams extends BasePaginateParams {
  is_active?: number;
  created_at?: string;
}

export interface LogysticsRequestsRes {
  branch_id: string;
  branch_name: string;
  category_id: string;
  weight: string;
  description: string;
  from_location: string;
  to_location: string;
  request_num: number;
  id: string;
  created_at: string;
  truck_id: string;
}

export interface LogysticsCategoriesRes {
  name: string;
  status: number;
  description: string;
  country_id: string;
  id: string;
  created_at: string;
}
