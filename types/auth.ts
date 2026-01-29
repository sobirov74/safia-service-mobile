export interface LoginByPhoneRes {
  success: true;
  code: string;
  message: string;
}

export interface LoginByPhoneBody {
  phone: string;
}

export interface LoginByPhoneVerifyBody {
  phone: string;
  code: string;
}
export type LoginBody = {
  username: string;
  password?: string;
};

export interface LoginTypes {
  access_token: string;
  refresh_token: string;
  token_type: string;
  status_user: string;
  success: boolean;
}
