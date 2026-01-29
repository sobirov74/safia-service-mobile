import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  CurrencyParams,
  PriceSheetMenuRes,
  PriceSheetsCategoriesParams,
  PriceSheetsCategoriesRes,
  PriceSheetsMenuParams,
  PriceSheetsProductsParams,
  PriceSheetsProductsRes,
  PriceSheetsRequestBody,
} from "@/types/price-sheets";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const priceSheetsRequestMutation = () => {
  return useMutation({
    mutationKey: ["hr_form_request_mutation"],
    mutationFn: async (body: PriceSheetsRequestBody) => {
      const { data } = await baseApi.post(
        "/pricer/api/v1/sticker-printer",
        body
      );
      return data as { file_url: string };
    },
  });
};

export const getMyPriceSheetsProducts = ({
  enabled = true,
  ...params
}: PriceSheetsProductsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["price-sheets-products", params],
    queryFn: () =>
      baseApi
        .get("/pricer/api/v1/products", { params })
        .then(
          ({ data: response }) =>
            response as BasePaginateRes<PriceSheetsProductsRes>
        ),
    enabled: !!token && enabled,
  });
};

export const getMyPriceSheetsCategories = ({
  enabled = true,
  ...params
}: PriceSheetsCategoriesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["price-sheets-category", params],
    queryFn: () =>
      baseApi
        .get("/pricer/api/v1/product_categories", { params })
        .then(({ data: response }) => response as PriceSheetsCategoriesRes[]),
    enabled: !!token && enabled,
  });
};

export const getMyPriceSheetMenus = ({
  enabled = true,
  ...params
}: PriceSheetsMenuParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["price-sheets-menu", params],
    queryFn: () =>
      baseApi
        .get("/pricer/api/v1/menus", { params })
        .then(({ data: response }) => response as PriceSheetMenuRes[]),
    enabled: !!token && enabled,
  });
};

export const getCurrencies = ({
  enabled = true,
  ...params
}: CurrencyParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["currency", params],
    queryFn: () =>
      baseApi
        .get("/pricer/api/v1/currencies", { params })
        .then(({ data: response }) => response as PriceSheetMenuRes[]),
    enabled: !!token && enabled,
  });
};
