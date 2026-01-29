import { BasePaginateParams } from "./base";

export enum ConcernStatus {
  ACTIVE = "active",
  COMPLETED = "completed",
  WAITING_FOR_CONFIRM = "waiting_for_confirm",
  IN_PROGRESS = "in_progress",
  REJECTED = "rejected",
  CLOSED = "closed",
  CANCELLED = "cancelled",
}
export interface ConcernRequestBody {
  extra_phone: string;
  category_id?: string;
  branch_id: string;
  branch_name: string;
  description: string;
  files: string[];
}

export interface ConcernConfirmRequestBody {
  confirmed: boolean;
  comment?: string;
  id: string;
}

export interface ConcernConfirmTaskBody {
  status?: ConcrenRequestTypes;
  id: string;
}

export interface ConcernCategoryRes {
  id: string;
  name: string;
  description: string;
  is_active: number;
  chat_id: number;
  created_at: string;
  updated_at: string;
}
export interface ConcernCategoryParams {
  is_active?: number;
  enabled?: boolean;
  name?: string;
}
export interface ConcernRequestsParams extends BasePaginateParams {
  is_active?: number;
  created_at?: string;
  client_id?: string;
}
export interface ConcernRequestRes {
  id: string;
  request_num: number;
  category_id: string;
  status_id: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  logs?: {
    id: string;
    user_id: string;
    request_id: string;
    full_name: string;
    status_id: string;
    status?: {
      id: string;
      name: string;
      description: string;
      is_active: number;
      order: number;
      created_at: string;
      updated_at: string;
    };
    created_at: string;
    state: string;
  }[];
  files?: string[];
  category?: ConcernCategoryRes;
  status?: {
    id: string;
    name: string;
    description: string;
    is_active: number;
    order: number;
    created_at: string;
    updated_at: string;
  };
  description: string;
  deny_reason: string;
  state: ConcernStatus;
  waiting_for_confirm_at: string;
  created_at: string;
  updated_at: string;
  cancelled_at: string;
  delayed_at: string;
  finished_at: string;
  closed_at: string;
}
export interface ConcernRequestParams {
  enabled?: boolean;
  id: string;
}
export enum ConcrenRequestTypes {
  in_progress = "in-progress",
  pass_on = "elevate",
  pass_down = "reject",
  solved = "finish",
}
