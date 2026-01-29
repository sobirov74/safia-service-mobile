export interface RegionsParams {
  country_id: string;
  status?: number;
  name?: string;
  enabled?: boolean;
}

export interface RegionsRes {
  id: string;
  name: string;
  status: number;
}
export interface DistrictsParams {
  region_id: string;
  status?: number;
  name?: string;
  enabled?: boolean;
}
