import { BasePaginateParams } from "./base";

export interface TransportationItemType {
  order_id?: string;
  product: string;
  image?: string;
  amount: number;
  comment: string;
}

export interface TransportationType {
  id: string;
  name: string;
  description: string;
  is_active: number;
}

export interface TransportationPeriodRes {
  id: string;
  name: string;
  description: string;
  is_active: number;
}

export interface TransportationDepartmentRes {
  id: string;
  name: string;
  description: string;
  is_active: number;
}
export interface TransportationRequestBody {
  department_id: string;
  period_id: string;
  type_id?: string;
  delivery_time?: string;
  items: TransportationItemType[];
  extra_phone: string;
}
export interface TransportationRequestParams {
  id: string;
  enabled?: boolean;
}
export interface TransportationRequestRes {
  id: string;
  department_id: string;
  period_id: string;
  period?: TransportationPeriodRes;
  type_id: string;
  delivery_time: string;
  status: number;
  request_num: number;
  items: TransportationItemType[];
}
export interface TransportationRequestsParams extends BasePaginateParams {
  created_at?: string;
  is_active?: number;
}
export interface TransportationRequestsRes {
  id: string;
  department_id: string;
  period_id: string;
  type_id: string;
  delivery_time: string;
  status: number;
  request_num: number;
}
