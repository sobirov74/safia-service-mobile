import { MsgStatus } from "./chats";

export interface ChatResType {
  message_id: number;
  chat_id: string;
  sender_id: string;
  content: string;
  files: string[];
  created_at: string;
  is_edited: boolean;
  edited_at: string;
  is_deleted: boolean;
  reply_to_message_id: string;
  status?: MsgStatus;
}
