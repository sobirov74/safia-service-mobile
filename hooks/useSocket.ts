import { BasePaginateRes } from "@/types/base";
import { ChatResType } from "@/types/chat";
import { ClientMessage, MessageType, ServerMessage } from "@/types/socket";
import { useEffect, useRef, useState } from "react";

export function useChatSocket(url: string) {
  const wsRef = useRef<WebSocket | null>(null);
  const [messages, setMessages] = useState<BasePaginateRes<ChatResType>>();
  const [connected, setConnected] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(false);

  const messageIds = useRef<Set<string | number>>(new Set());

  // ---------- CONNECT ----------
  useEffect(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    const socket = new WebSocket(url);
    wsRef.current = socket;

    socket.onopen = () => {
      setConnected(true);

      socket.send(JSON.stringify({ type: MessageType.GET_HISTORY, page: 1 }));
      socket.send(JSON.stringify({ type: MessageType.READ_ALL }));
    };

    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data) as ServerMessage;
      if (msg.type === MessageType.HISTORY) {
        const data = msg.data as BasePaginateRes<ChatResType>;
        const unique: ChatResType[] = [];
        for (const item of data?.items || []) {
          if (!messageIds.current.has(item.message_id)) {
            messageIds.current.add(item.message_id);
            unique.push(item);
          }
        }

        setMessages((prev: any) => ({
          ...prev,
          ...msg.data,
          items: [...(prev?.items || []), ...unique],
        }));
      }

      if (msg.type === MessageType.NEW_MESSAGE) {
        const message = msg.data as ChatResType;
        if (!messageIds.current.has(message.message_id)) {
          messageIds.current.add(message.message_id);
          setMessages((prev: any) => ({
            ...prev,
            items: [msg.data, ...(prev?.items || [])],
          }));
        }
        // setMessages((prev) => [...prev, msg.data]);
      }
    };

    socket.onclose = () => {
      setConnected(false);
      wsRef.current = null;
    };

    return () => {
      socket.send(JSON.stringify({ type: MessageType.READ_ALL }));
      socket.close();
      wsRef.current = null;
      // messageIds.current.clear();
    };
  }, [url]);

  // ✅ Safe send function
  function sendMessage(msg: ClientMessage) {
    if (!wsRef.current) {
      return;
    }

    if (wsRef.current.readyState !== WebSocket.OPEN) {
      return;
    }

    wsRef.current.send(JSON.stringify(msg));
  }

  return {
    messages,
    sendMessage,
    connected,
  };
}
