import { BasePaginateParams } from "./base";

export enum StaffStatus {
  ACTIVE = "active",
  COMPLETED = "completed",
  WAITING_FOR_CONFIRM = "waiting_for_confirm",
  IN_PROGRESS = "in_progress",
  REJECTED = "rejected",
  CLOSED = "closed",
  CANCELLED = "cancelled",
}

export interface StaffRequestProductBody {
  product_type: StaffFoodTypes;
  product_id: string;
  quantity: number;
}

export interface StaffOrderProductRes {
  id: string;
  product_type: string;
  product_id: string;
  product_name: string;
  quantity: number;
}

export interface StaffRequestBody {
  branch_id: string;
  branch_name: string;
  delivery_date: string;
  menu_id: string;
  items: StaffRequestProductBody[];
  comment?: string;
}

export interface StaffRateBody {
  supplier_id: string;
  supplier_name: string;
  branch_id: string;
  branch_name: string;
  rating: number;
  comment: string;
}

export interface StaffRequestsParams extends BasePaginateParams {
  is_active?: number;
  created_at?: string;
  client_id?: string;
  supplier_id?: string;
}

export interface StaffCheckRequestsParams {
  branch_id: string;
  delivery_date: string;
  enabled?: boolean;
}
export interface StaffRequestRes {
  created_at: string;
  updated_at: string;
  id: string;
  supplier_id: string;
  supplier_name: string;
  branch_id: string;
  branch_name: string;
  delivery_date: string;
  status: string;
  items: StaffOrderProductRes[]; // key is food type, value is quantity
}

export interface StaffMenusParams extends BasePaginateParams {
  is_active?: boolean;
  created_at?: string;
  client_id?: string;
  weekday?: number;
  disable_pagination?: boolean;
  next_week?: boolean;
  supplier_id?: string;
  branch_id?: string;
}

export interface StaffProductRes {
  product_type: StaffFoodTypes;
  id: string;
  name: string;
}

export interface StaffMenuRes {
  created_at: string;
  updated_at: string;
  id: string;
  supplier_id: string;
  supplier_name: string;
  image_url: string;
  weekday: number;
  is_active: boolean;
  products?: StaffProductRes[];
}

export interface StaffMenuWeeklyRes {
  timezone: string;
  week_start: string;
  week_end: string;
  days: {
    weekday: number;
    date: string;
    is_ordered: boolean;
    menu?: StaffMenuRes;
    order?: StaffRequestRes;
  }[];
}
export interface StaffRequestParams {
  enabled?: boolean;
  id: string;
}
export enum StaffFoodTypes {
  FOOD = "FOOD",
  SALAD = "SALAD",
  BREAD = "BREAD",
}

export interface StaffCheckOrderStatus {
  order?: {
    created_at: string;
    updated_at: string;
    id: string;
    number: number;
    supplier_id: string;
    supplier_name: string;
    branch_id: string;
    branch_name: string;
    delivery_date: string;
    menu_id: string;
    menu_image_url: string;
    status: string;
    comment: string;
    items?: {
      id: string;
      product_type: StaffFoodTypes;
      product_id: string;
      product_name: string;
      quantity: number;
    }[];
  };
  exists?: boolean;
}
