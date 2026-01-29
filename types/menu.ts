import { BasePaginateParams } from "./base";

export interface MenuBody {
  type_id: string;
  amount: number;
  comment: string;
  extra_phone: string;
  branch_id?: string;
  branch_name?: string;
}

export interface MenuParams extends BasePaginateParams {
  is_active?: number;
  created_at?: string;
}

export interface MenuRes {
  id: string;
  request_num: number;
  client_id: string;
  client_name: string;
  type?: MenuTypesRes;
  status: number;
  amount: number;
  created_at: string;
  comment: string;
  extra_phone: string;
}

export interface MenuOneParams {
  id: string;
  enabled?: boolean;
}
export interface MenuTypesRes {
  id: string;
  name: string;
  description: string;
  extra_phone: string;
  is_active: number;
}
