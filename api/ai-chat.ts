import useAuthStore from "@/store/auth";
import {
  ConversationBody,
  ConversationPostRes,
  ConversationRes,
  ConversationsRes,
} from "@/types/ai-chats";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getAiChats = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ai_chats"],
    queryFn: () =>
      baseApi
        .get<ConversationsRes[]>("/dispatch/api/v1/chat/conversations")
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const getAiChat = ({ enabled = true, conversation_id = "" }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["ai_chat", conversation_id],
    queryFn: () => {
      return baseApi
        .get<ConversationRes>(
          `/dispatch/api/v1/chat/conversations/${conversation_id}`
        )
        .then(({ data: response }) => response);
    },
    enabled: !!token && enabled,
  });
};

export const aiConversationMutation = () => {
  return useMutation({
    mutationKey: ["ai_conversation_mutation"],
    mutationFn: async (body: ConversationBody) => {
      const { data } = await baseApi.post<ConversationPostRes>(
        "/dispatch/api/v1/chat/messages",
        body
      );
      return data;
    },
  });
};
