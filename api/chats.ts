import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import {
  ChatBody,
  ChatMessagesParams,
  ChatMessagesRes,
  ChatRes,
  ChatsParams,
  ChatsRes,
  ChatTypes,
  DepartmentChatCreateRes,
  DepartmentChatsRes,
} from "@/types/chats";
import queryClient from "@/utils/query-client";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const getChats = ({ enabled = true, ...params }: ChatsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["chats", params],
    queryFn: () =>
      baseApi
        .get<BasePaginateRes<ChatsRes>>("/chats/api/v1/chats", { params })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
export const getDepartmentChats = ({ enabled = true }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["department_chats"],
    queryFn: () =>
      baseApi
        .get<DepartmentChatsRes[]>("/chats/api/v1/departments")
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const getChat = ({ enabled = true, chat_id = "" }) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["chat", chat_id],
    queryFn: () => {
      return baseApi
        .get<ChatRes>(`/chats/api/v1/chats/${chat_id}`)
        .then(({ data: response }) => response);
    },
    enabled: !!token && enabled,
  });
};

export const getChatMessages = ({
  enabled = true,
  chat_id,
  ...params
}: ChatMessagesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["chat", chat_id, params],
    queryFn: async () => {
      const { data: response } = await baseApi.get<
        BasePaginateRes<ChatMessagesRes>
      >(`/chats/api/v1/messages/chat/${chat_id}`, { params });
      return response;
    },
    enabled: !!token && enabled,
  });
};

export const createChatMutation = () => {
  return useMutation({
    mutationKey: ["chat_mutation"],
    mutationFn: async ({ chat_type, chat_id, ...body }: ChatBody) => {
      if (chat_type === ChatTypes.department && !chat_id) {
        const { data } = await baseApi.post<DepartmentChatCreateRes>(
          "/chats/api/v1/departments/chats",
          body
        );
        queryClient.removeQueries({ queryKey: ["department_chats"] });
        return data;
      } else {
        const { data } = await baseApi.post<DepartmentChatCreateRes>(
          "/chats/api/v1/messages",
          { chat_id, chat_type, ...body }
        );
        return data;
      }
    },
  });
};
