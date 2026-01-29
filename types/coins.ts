import { BasePaginateParams } from "./base";

export interface CoinRequestBody {
  amount: string;
  branch_name: string;
  branch_id: string;
  country_id: string;
  description: string;
  nominal: string;
}
export interface CoinRequestsParams extends BasePaginateParams {
  is_active?: number;
  created_at?: string;
}
export interface CoinRequestRes {
  amount: string;
  branch_name: string;
  branch_id: string;
  country_id: string;
  id: string;
  created_at: string;
  status: number;
  request_num: number;
  description: string;
  nominal: string;
}
export interface CoinRequestsRes {
  amount: string;
  branch_name: string;
  branch_id: string;
  country_id: string;
  id: string;
  created_at: string;
  status: number;
  request_num: number;
}

export interface CoinRequestParams {
  enabled?: boolean;
  id: string;
}
