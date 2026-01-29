export interface ConversationsRes {
  id: string;
  user_id: string;
  title: string;
  last_message_preview: string;
  created_at: string;
  updated_at: string;
}
export interface ConversationRes {
  id: string;
  user_id: string;
  title: string;
  last_message_preview: string;
  messages?: {
    id: string;
    conversation_id: string;
    role: "user" | "assistant";
    content: string;
    tokens_used: number;
    file_path: string;
    file_url: string;
    created_at: string;
  }[];
  created_at: string;
  updated_at: string;
}

export interface ConversationBody {
  content: string;
  conversation_id?: string;
  file_path?: string;
  generate_image?: boolean;
}

export interface ConversationPostRes {
  assistant_message?: {
    content: string;
    conversation_id: string;
    created_at: string;
    file_path: string;
    file_url: string;
    id: string;
    role: string;
    tokens_used: null;
  };
  conversation?: {
    created_at: string;
    id: string;
    last_message_preview: string;
    title: string;
    updated_at: string;
    user_id: string;
  };
  user_message?: {
    content: string;
    conversation_id: string;
    created_at: string;
    file_path: string;
    file_url: string;
    id: string;
    role: string;
    tokens_used: null;
  };
}

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  isLoading?: boolean;
  fileUrl?: string;
};
