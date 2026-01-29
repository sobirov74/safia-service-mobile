import {
  LoginBody,
  LoginByPhoneBody,
  LoginByPhoneRes,
  LoginByPhoneVerifyBody,
  LoginTypes,
} from "@/types/auth";
import toast from "@/utils/toast";
import { useMutation } from "@tanstack/react-query";
import baseApi from "./base_api";

const contentType = "application/x-www-form-urlencoded";

const headers = {
  headers: { "Content-Type": contentType },
};

export const loginMutation = () => {
  return useMutation({
    mutationKey: ["login_mutation"],
    mutationFn: async (body: LoginBody) => {
      const { data } = await baseApi.post("/base/api/v1/login", body, headers);

      return data as LoginTypes;
    },
    onError: (e) => toast(e?.message),
    retry: 3,
    retryDelay: 1000,
  });
};

export const loginByPhoneMutation = () => {
  return useMutation({
    mutationKey: ["login_by_phone_mutation"],
    mutationFn: async (body: LoginByPhoneBody) => {
      const { data } = await baseApi.post(
        "/base/api/v1/login/phone/start",
        body
      );

      return data as LoginByPhoneRes;
    },
  });
};

export const loginByPhoneVerifyMutation = () => {
  return useMutation({
    mutationKey: ["login_by_phone_verify_mutation"],
    mutationFn: async (body: LoginByPhoneVerifyBody) => {
      const { data } = await baseApi.post(
        "/base/api/v1/login/phone/verify",
        body
      );

      return data as LoginTypes;
    },
  });
};
