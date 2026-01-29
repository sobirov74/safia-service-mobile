export interface ReportsBody {
  report_type: keyof typeof ReportType;
  target_date: string;
  weekly?: boolean;
  enabled?: boolean;
}

// zenit_planshet id = 90d4d15c-0650-4598-b485-26eb2dab1fb1

export interface ReportsRes {
  id: number;
  name: string;
  employee_id: number;
  gender: string;
  username: string;
  phone: string;
  job_name: string;
  is_active: boolean;
  tg_id: number;
  division_id: number;
  division?: {
    id: number;
    name: string;
    is_active: boolean;
    created_at: string;
  };
  group_list?: {
    id: number;
    name: string;
    is_active: boolean;
    created_at: string;
  }[];
  created_at: string;
  updated_at: string;
  white_list: boolean;
}

export enum ReportType {
  SALES = "SALES",
  OPERATIONS = "OPERATIONS_ANALYTICS",
  LOYALTY = "LOYALTY_PENETRATION",
  LOYALTY_NO_DELIVERY = "LOYALTY_PENETRATION_NO_DELIVERY",
  YEARLY_BRANCH = "YEARLY_BRANCH_REPORT",
}
