export interface BasePaginateRes<T> {
  total: number;
  total_pages: number;
  page: number;
  size: number;
  pages: number;
  items?: T[];
}

export interface BasePaginateParams {
  page?: number;
  size?: number;
  enabled?: boolean;
}

export interface FilesRes {
  id: string;
  request_id: string;
  file_path: string;
  created_at: string;
}

export interface LogsRes {
  id: string;
  request_id: string;
  full_name: string;
  status: number;
  created_at: string;
}

export interface BaseError extends Error {
  response?: {
    data?: {
      detail?: string;
    };
  };
}
