import ChatUiScreen from "@/components/ui/ChatUiScreen";
import { ChatTypes } from "@/types/chats";

const AllChats = () => {
  return <ChatUiScreen chat_type={ChatTypes.all} />;
};

export default AllChats;
