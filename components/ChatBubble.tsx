import { baseColors, Colors } from "@/constants/Colors";
import { ChatMessagesRes, MsgStatus } from "@/types/chats";
import { isImagePath } from "@/utils/files";
import { Ionicons } from "@expo/vector-icons";
import dayjs from "dayjs";
import { memo } from "react";
import {
  ColorSchemeName,
  Linking,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { BaseImage } from "./BaseImage";
import Typography, { Weight } from "./Typography";

interface Props {
  message: ChatMessagesRes;
  myId: string;
  colorScheme?: ColorSchemeName;
}

const IconName = {
  [MsgStatus.error]: "close-circle-outline",
  [MsgStatus.pending]: "time-outline",
  [MsgStatus.sent]: "checkmark-done",
};
type ColorKey = keyof typeof Colors.light;
type ColorScheme = keyof typeof Colors;

const IconColors: Record<MsgStatus, ColorKey> = {
  [MsgStatus.error]: "danger",
  [MsgStatus.pending]: "textGray",
  [MsgStatus.sent]: "white",
};

const ChatBubbleComponent: React.FC<Props> = ({
  message,
  myId,
  colorScheme,
}) => {
  const isMyMsg = message.sender_id === myId;
  const isDark = colorScheme === "dark";
  const scheme: ColorScheme = colorScheme ?? "light";

  const renderItem = ({ item, index }: { item: string; index: number }) => {
    return isImagePath(item) ? (
      <BaseImage
        source={item}
        style={styles.thumbnail}
        enablePreview
        resizeMode="cover"
      />
    ) : (
      <Pressable
        onPress={() => Linking.openURL(`${item}`)}
        style={[
          styles.thumbnail,
          styles.fileTile,
          {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <Typography weight={Weight.bold}>FILE</Typography>
      </Pressable>
    );
  };

  return (
    <View
      style={[
        styles.container,
        isMyMsg ? styles.userContainer : styles.assistantContainer,
      ]}
    >
      <View
        style={[
          styles.bubble,
          isMyMsg
            ? styles.userBubble
            : {
                ...styles.assistantBubble,
                backgroundColor: isDark ? baseColors.black : baseColors.baseBg,
              },
        ]}
      >
        {!!message.files?.length && (
          <FlatList
            data={message.files || []}
            renderItem={renderItem}
            keyExtractor={(_, idx) => `${idx}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.list}
          />
        )}
        {/* {message.isLoading && <TypingIndicator />} */}
        {message.content && (
          <Typography
            style={[
              styles.text,
              {
                color: isMyMsg || isDark ? baseColors.white : baseColors.black,
              },
            ]}
          >
            {message.content}
          </Typography>
        )}
        <View style={styles.bottom}>
          <Typography
            style={{
              fontSize: 8,
              color: isMyMsg ? baseColors.white : undefined,
            }}
          >
            {dayjs(message.created_at).format("HH:mm")}
          </Typography>
          {isMyMsg && (
            <Ionicons
              name={IconName[message.status || MsgStatus.sent] as any}
              color={
                Colors[scheme][IconColors[message.status || MsgStatus.sent]]
              }
            />
          )}
        </View>
      </View>
    </View>
  );
};

export const ChatBubble = memo(ChatBubbleComponent, (prev, next) => {
  return (
    prev.message.chat_id === next.message.chat_id &&
    prev.message.content === next.message.content &&
    prev.message.status === next.message.status &&
    prev.message.files === next.message.files &&
    prev.myId === next.myId &&
    prev.message.message_id === next.message.message_id &&
    prev.message.reply_to_message_id === next.message.reply_to_message_id &&
    prev.message.sender_id === next.message.sender_id
  );
});

export default ChatBubble;

const styles = StyleSheet.create({
  bottom: {
    flexDirection: "row",
    gap: 4,
    alignSelf: "flex-end",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    width: "100%",
    marginVertical: 6,
    paddingHorizontal: 12,
  },

  userContainer: {
    alignItems: "flex-end",
  },

  assistantContainer: {
    alignItems: "flex-start",
  },

  bubble: {
    maxWidth: "85%",
    padding: 12,
    borderRadius: 16,
  },

  userBubble: {
    backgroundColor: "#10A37F",
    borderTopRightRadius: 4,
  },

  assistantBubble: {
    borderTopLeftRadius: 4,
  },

  text: {
    fontSize: 16,
    lineHeight: 22,
  },
  thumbnail: {
    width: 60,
    height: 60,
    marginBottom: 8,
    borderRadius: 12,
  },
  fileTile: {
    alignItems: "center",
    justifyContent: "center",
  },
  list: { flexGrow: 0 },
});
