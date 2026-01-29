export interface DepartmentRes {
  name: string;
  status: number;
  country_id: string;
  code: string;
  image: string;
  title: string;
  description: string;
  logo: string;
  phone_number: string;
  id: string;
  created_at: string;
  catalog?: string;
  working_status?: boolean;
}

export interface DepartmentParams {
  status?: number;
  name?: string;
  enabled?: boolean;
}

export interface InstructionRes {
  title: string;
  status: number;
  image: string;
  description: string;
  department_id: string;
  id: string;
  created_at: string;
}

export interface InstructionParams {
  department: string;
  enabled?: boolean;
}
