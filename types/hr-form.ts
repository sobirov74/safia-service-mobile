import { BasePaginateParams, FilesRes } from "./base";

export interface HrFormRequestBody {
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  installment: number;
  details?: {
    product_id: string;
    amount: number;
    size_id: string;
  }[];
  country_id: string;
  client_name: string;
}
export interface HrFormRequestParams {
  enabled?: boolean;
  id: string;
}
export interface HrFormRequestRes {
  id: string;
  request_num: number;
  client_name: string;
  details?: {
    id: string;
    amount: number;
    size?: {
      id: string;
      is_universal: number;
      name: string;
    };
    confirmed: number;
  }[];
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  logs?: {
    id: string;
    user_id: string;
    request_id: string;
    full_name: string;
    status: number;
    created_at: string;
  }[];
  deny_reason: string;
  status: number;
  created_at: string;
  finished_at: string;
  price: number;
}
export interface HrFormRequestsParams extends BasePaginateParams {
  branch_id?: string;
  client_name?: string;
  from_date?: string;
  to_date?: string;
  created_at?: string;
  request_num?: number;
  status?: number;
  is_active?: number;
}

export interface HrFormsCartItems {
  id: string;
  amount: number;
  name?: string;
  price?: number;
  image?: string;
  size?: {
    id: string;
    is_universal?: number;
    name: string;
  };
}

export interface HrFormRequestsRes {
  id: string;
  request_num?: number;
  client_name?: string;
  details?: {
    id?: string;
    amount?: number;
    size?: {
      id?: string;
      is_universal?: number;
      name?: string;
    };
    confirmed?: number;
  }[];
  branch_id?: string;
  branch_name?: string;
  extra_phone?: string;
  status?: number;
  created_at?: string;
  finished_at?: string;
  price?: number;
  country_id?: string;
}

export interface HrFormProductsRes {
  id: string;
  name: string;
  price: number;
  is_active: number;
  is_universal_size: number;
  description: string;
  created_at: string;
  updated_at: string;
  files?: FilesRes[];
}

export interface HrFormProductsParams {
  name?: string;
  is_active?: number;
  enabled?: boolean;
  category_id?: string;
}

export interface HrFormCategoriesRes {
  name: string;
  description: string;
  id: string;
}

export interface HrFormSizesRes {
  id: string;
  is_universal?: number;
  name: string;
}
export interface HrFormCategoriesParams {
  name?: string;
  is_active?: number;
  enabled?: boolean;
}
