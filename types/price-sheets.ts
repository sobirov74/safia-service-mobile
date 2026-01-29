import { BasePaginateParams } from "./base";

export interface PriceSheetsCategoriesParams {
  menu_id: string;
  name?: string;
  enabled?: boolean;
}
export interface PriceSheetsCategoriesRes {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
}
export interface PriceSheetsProductsParams extends BasePaginateParams {
  name?: string;
  parent_id?: string;
  currency?: string;
  language?: string;
  category_id: string;
}
export interface PriceSheetsProductsRes {
  id: string;
  name: Record<string, string>; // language: value in that language
  code?: string;
  num?: string;
  parent_id?: string;
  total_price?: number;
  is_active?: boolean;
  created_at?: string;
  multi_language?: number;
  amount: number;
}
export interface PriceSheetsRequestBody {
  category_id?: string;
  products: Record<string, number>; // key- product id, value- quantity
  languages: Record<number, string>; // key- first or second, value- language
  currency?: string;
}
export interface PriceSheetsRequestParams {}
export interface PriceSheetsRequestRes {}
export interface PriceSheetsRequestsParams {}
export interface PriceSheetsRequestsRes {}

export interface PriceSheetMenuRes {
  id: string;
  name: string;
  is_active: boolean;
  created_at: string;
}

export interface PriceSheetsMenuParams {
  enabled?: boolean;
  name?: string;
  is_active?: boolean;
}
export interface CurrencyParams {
  enabled?: boolean;
  name?: string;
  menu_id: string;
}
