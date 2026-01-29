import ChatUiScreen from "@/components/ui/ChatUiScreen";
import { ChatTypes } from "@/types/chats";

const GroupChats = () => {
  return <ChatUiScreen chat_type={ChatTypes.group} />;
};

export default GroupChats;
