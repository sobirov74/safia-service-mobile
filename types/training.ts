import { BasePaginateParams } from "./base";

export interface TrainingBody {
  full_name: string;
  photo_url?: string;
  branch_id: string;
  branch_name: string;
  training_type_id: string;
  shift: number;
  comment: string;
  phone_number: string;
}

export interface TrainingParams extends BasePaginateParams {
  search?: string;
  order_by?: string;
  branch_id?: string;
  status_code?: number;
  status?: string;
  shift?: string;
  training_type_id?: string;
  created_at_from?: string;
  created_at_to?: string;
  created_by?: string;
}

export interface TrainingRes {
  created_by: string;
  created_by_name: string;
  updated_by: string;
  updated_by_name: string;
  created_at: string;
  updated_at: string;
  id: string;
  number: number;
  full_name: string;
  photo_url: string;
  branch_id: string;
  branch_name: string;
  status_code: number;
  training_type?: TrainingTypesRes;
  comment: string;
  shift: string;
  accepted_at: string;
  completed_at: string;
  phone_number: string;
}

export interface TrainingTypesParams extends BasePaginateParams {
  search?: string;
  order_by?: string;
  name?: string;
}

export interface TrainingOneParams {
  id: string;
  enabled?: boolean;
}
export interface TrainingTypesRes {
  created_at: string;
  updated_at: string;
  id: string;
  name: string;
  description: string;
  is_active: true;
}
