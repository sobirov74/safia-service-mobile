import { BasePaginateRes } from "./base";
import { ChatResType } from "./chat";

export type ServerMessage =
  | {
      type: MessageType.MESSAGE;
      data: ChatResType;
    }
  | {
      type: MessageType.NEW_MESSAGE;
      data: ChatResType;
    }
  | {
      type: MessageType.HISTORY;
      data: BasePaginateRes<ChatResType>;
      page?: number;
      size?: number;
      total_pages: number;
    }
  | {
      type: MessageType.UNREAD_COUNT;
      data: { unread_count: number };
    }
  | {
      type: MessageType.CONNECTED;
      data: { chat_id: string; user_id: string; message: string };
    }
  | {
      type: "error";
      data: any;
    };

export type ClientMessage =
  | {
      type: MessageType.MESSAGE;
      content: string;
      files?: string[];
    }
  | {
      type: MessageType.GET_HISTORY;
      page?: number;
      size?: number;
      total_pages?: number;
    }
  | {
      type: MessageType.READ;
      message_ids: number[];
    }
  | {
      type: MessageType.TYPING;
      is_typing: boolean;
    }
  | {
      type: "ping";
    };

export enum MessageType {
  MESSAGE = "message",
  NEW_MESSAGE = "new_message",
  HISTORY = "history",
  GET_HISTORY = "get_history",
  GET_UNREAD = "get_unread",
  CONNECTED = "connected",
  TYPING = "typing",
  READ_ALL = "read_all",
  READ = "read",
  UNREAD_COUNT = "unread_count",
}
