import { RequestStatus } from "@/utils/statuses";
import { BasePaginateParams, FilesRes } from "./base";

export interface InventoryCategoryParams {
  country_id?: string;
  enabled?: boolean;
  is_active?: number;
}

export interface InventoryProductParams extends BasePaginateParams {
  category_id?: string;
  parent_id?: string;
  is_active?: number;
  name?: string;
}
export interface InventoryCategoryRes {
  name: string;
  country_id: string;
  country: string;
  deadline_hours: number;
  is_urgent: number;
  parent_id: string;
  is_active: number;
  is_child: number;
  image: string;
  id: string;
  created_at: string;
  origin?: {
    name: string;
    id: string;
    created_at: string;
  };
}

export interface InventoryProductRes {
  id: string;
  name: string;
  code: string;
  num: string;
  producttype: string;
  parentid: string;
  mainunit: string;
  total_price: number;
  is_active: number;
  price: number;
  sklad_id: string[];
  image: string;
  country_id: string;
  category_id: string;
}

export interface InventoryRequestRes {
  category_id: string;
  branch_id: string;
  branch_name: string;
  client_name: string;
  client_phone: string;
  extra_phone: string;
  status: number;
  description: string;
  id: string;
  request_num: number;
  created_at: string;
  master_id: string;
  master_name: string;
  expense?: {
    status: number;
    amount: number;
    product: {
      name: string;
      id: string;
      image: string;
    };
  }[];
  files: FilesRes[];
}

export interface InventoryRequestBody {
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  country_id: string;
  files: string[];
  expense?: {
    product_id: string;
    amount: number;
  }[];
}
export interface InventoryUpdateRequestBody {
  branch_id?: string;
  branch_name?: string;
  extra_phone?: string;
  description?: string;
  country_id?: string;
  client_id?: string;
  client_name?: string;
  deadline?: string;
  status?: RequestStatus;
  id?: string;
}

export interface InventoryRequestParams extends BasePaginateParams {
  is_active?: number;
  created_at?: string;
}

export interface InvRequestParams {
  enabled?: boolean;
  id: string;
}
