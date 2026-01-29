export interface ContactsParams {
  search?: string;
  enabled?: boolean;
  contactType: ContactType;
}

export interface ContactsRes {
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

export enum ContactType {
  managers = "managers",
  zenit_office = "zenit_office",
  factory_uchtepa = "factory_uchtepa",
  colleagues = "colleagues",
}
