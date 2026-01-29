import { BasePaginateParams } from "./base";

export interface BookingRequestBody {
  room_id: string;
  reservation_date: string;
  start_time: string;
  end_time: string;
  comment: string;
}
export interface BookingRequestParams {
  id: string;
  enabled?: boolean;
}
export interface BookingRequestRes {
  room_id: string;
  reservation_date: string;
  start_time: string;
  end_time: string;
  comment: string;
  id: string;
  user_id: string;
  user_name: string;
  status: number;
  created_at: string;
}
export interface BookingRequestsParams extends BasePaginateParams {}
export interface BookingOfficesParams {
  country_id?: string;
  enabled?: boolean;
}
export interface BookingRoomsParams {
  id: string;
  enabled?: boolean;
}

export interface BookingTimeParams {
  id: string;
  schedule_date: string;
  enabled?: boolean;
}

export interface BookingTimeSlots {
  start_time: string;
  end_time: string;
  is_available: boolean;
  reservation?: {
    room_id: string;
    reservation_date: string;
    start_time: string;
    end_time: string;
    comment: string;
    id: string;
    user_id: string;
    user_name: string;
    status: number;
    created_at: string;
  };
}

export interface BookingTimesRes {
  room_id: string;
  date: string;
  time_slots?: BookingTimeSlots[];
}

export interface BookingOfficesRes {
  name: string;
  country_id: string;
  address: string;
  status: number;
  id: string;
  created_at: string;
}
export interface BookingRoomsRes {
  name: string;
  office_id: string;
  capacity: number;
  status: number;
  id: string;
  created_at: string;
  office?: BookingOfficesRes;
}
