import { BasePaginateParams } from "./base";

export interface NotificationsLogsRes extends BasePaginateParams {
  title: string;
  message: string;
  device_token: string;
  user_id: string;
  id: number;
  department_code: string;
  request_id: string;
  request_num: number;
  provider: string;
  status: string;
  response: string;
  created_at: string;
}

export interface MainNotificationType {
  collapseKey: string;
  data: {
    department_code: string;
    request_id: string;
    user_type: "client" | "master";
  };
  from: string;
  messageId: string;
  notification: {
    android: {};
    body: string;
    title: string;
  };
  originalPriority: number;
  priority: number;
  sentTime: number;
  ttl: number;
}
