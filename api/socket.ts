import { ClientMessage, ServerMessage } from "@/types/socket";

type MessageListener = (data: ServerMessage) => void;

class WSClient {
  private socket: WebSocket | null = null;
  private listeners = new Set<MessageListener>();
  private url: string | null = null;

  connect(url: string, onOpen?: () => void) {
    if (this.socket) return;

    this.url = url;
    this.socket = new WebSocket(url);

    this.socket.onopen = () => {
      onOpen?.(); // ✅ call when socket is truly ready
    };

    this.socket.onmessage = (event) => {
      const msg = JSON.parse(event.data) as ServerMessage;
      this.listeners.forEach((fn) => fn(msg));
    };

    this.socket.onclose = () => {
      this.socket = null;
    };
  }

  send(message: ClientMessage) {
    if (!this.socket) {
      return;
    }
    this.socket?.send(JSON.stringify(message));
  }

  close() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
      this.listeners.clear();
    }
  }

  subscribe(fn: MessageListener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
}

export const wsClient = new WSClient();
