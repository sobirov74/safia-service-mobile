import { FilesRes, LogsRes } from "./base";

export interface HrPositionsRes {
  id: string;
  name: string;
  is_active: number;
  created_at: string;
  updated_at: string;
}

export interface HrPositionsParams {
  name?: string;
  is_active?: number;
  enabled?: boolean;
}

export interface HrTimeSlotsRes {
  work_day: string;
  is_closed: number;
  start_time: string;
  end_time: string;
  max_requests: number;
  exception?: {
    is_closed: number;
    start_time: null;
    end_time: null;
    max_requests: null;
  };
  free_slots?: {
    time: string;
    amount: number;
  }[];
}

export interface HrRequestBody {
  branch_id: string;
  branch_name: string;
  meet_time: string;
  position_id: string;
  client_name: string;
}

export interface HrRequestRes {
  id: string;
  request_num: number;
  client_name: string;
  branch_id: string;
  branch_name: string;
  client_phone: string;
  extra_phone: string;
  logs?: LogsRes[];
  files?: FilesRes[];
  deny_reason: string;
  status: number;
  description: string;
  meet_time: string;
  position_id: string;
  position?: HrPositionsRes;
  created_at: string;
  updated_at: string;
  cancelled_at: string;
  finished_at: string;
}
