import { BranchesRes } from "./branch";

export interface MeRes {
  id: string;
  full_name: string;
  username: string;
  phone_number: string;
  created_at: string;
  role?: {
    id: string;
    name: string;
    description: string;
    created_at: string;
    access: {
      id: string;
      permission?: {
        id: string;
        name: string;
        link: string;
      };
    }[];
    country_role: {
      country?: {
        name: string;
        iiko_username: string;
        iiko_password: string;
        status: number;
        iiko_base_url: string;
        id: string;
        created_at: string;
      };
    }[];
    is_active: number;
  };
  branches: { branch: BranchesRes }[];
  master?: {
    id: string;
    name: string;
    department_id: string;
    status: number;
  }[];
  device_token?: string;
}

export interface UserBody {
  username: string;
  platform?: string;
  password?: string;
  id?: string;
  phone_number?: string;
  full_name?: string;
  device_token?: string;
  role_id?: string;
  branches?: string;
}
