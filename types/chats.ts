import { BasePaginateParams } from "./base";

export enum ChatTypes {
  //   private = "private",
  //   channel = "channel",
  all = "all",
  group = "group",
  department = "department",
}

export enum MsgStatus {
  pending = "pending",
  sent = "sent",
  error = "error",
}

export interface ChatsRes {
  chat_id: string;
  chat_type: string;
  title: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
  description: string;
  avatar_url: string;
  member_count: number;
  unread_count: number;
  last_message_at: string;
}

export interface ChatRes {
  chat_id: string;
  chat_type: string;
  title: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
  is_public: true;
  description: string;
  avatar_url: string;
  member_count: number;
  last_message_at: string;
  members: [];
}
export interface ChatMessagesRes {
  message_id: number;
  chat_id?: string;
  sender_id: string;
  content?: string;
  files?: string[];
  created_at?: string;
  is_edited?: boolean;
  edited_at?: string;
  is_deleted?: boolean;
  reply_to_message_id?: string;
  status?: MsgStatus;
}

export interface ChatMessagesParams extends BasePaginateParams {
  chat_id: string;
  before_message_id?: string;
}
export interface DepartmentChatsRes {
  id: string;
  name: string;
  title: string;
  description: string;
  code: string;
  logo: string;
  phone_number: string;
  status: number;
  chat_id: string;
  unread_count: number;
  country_id: string;
  image: string;
  catalog: string;
  created_at: string;
}
export interface DepartmentChatCreateRes {
  chat_id: string;
  department_id: string;
  department_name: string;
  country_id: string;
  user_id: string;
  status: string;
  created_at: string;
  closed_at: string;
  last_message_at: string;
  message_count: number;
  unread_count: number;
  user?: {
    id: string;
    full_name: string;
    username: string;
    phone_number: string;
    job_name: string;
  };
}

export interface ChatBody {
  department_id?: string;
  country_id: string;
  title: string;
  content?: string;
  files?: string[];
  chat_type?: ChatTypes;
  chat_id?: string;

  reply_to_message_id?: number;
}

export interface ChatsParams extends BasePaginateParams {
  chat_type?: ChatTypes;
}

export interface ChatsBody {
  chat_type: ChatTypes;
  title?: string;
  is_public?: boolean;
  description?: string;
  avatar_url?: string;
  member_ids?: string[];
}
