import CopyIcon from "@/assets/icons/copy.svg";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { ChatMessage } from "@/types/ai-chats";
import { isImagePath } from "@/utils/files";
import toast from "@/utils/toast";
import * as Clipboard from "expo-clipboard";
import React, { memo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, View } from "react-native";
import { BaseImage } from "./BaseImage";
import TypingIndicator from "./TypingIndicator";
import Typography, { Weight } from "./Typography";

interface Props {
  message: ChatMessage;
}

const ChatBubbleComponent: React.FC<Props> = ({ message }) => {
  const isUser = message.role === "user";
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { t } = useTranslation();

  const copyToClipboard = useCallback((text: string) => {
    Clipboard.setStringAsync(text);
    toast(t("copied"));
    // give feedback:
  }, []);

  return (
    <View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.assistantContainer,
      ]}
    >
      <View
        style={[
          styles.bubble,
          isUser
            ? { ...styles.userBubble }
            : {
                ...styles.assistantBubble,
                backgroundColor: isDark ? baseColors.black : baseColors.baseBg,
              },
        ]}
      >
        {!isUser && !!message.text && (
          <Pressable
            style={styles.copyBtn}
            onPress={() => copyToClipboard(message.text)}
          >
            <CopyIcon />
          </Pressable>
        )}
        {!!message.fileUrl &&
          (isImagePath(message.fileUrl) ? (
            <BaseImage
              source={message.fileUrl}
              style={styles.thumbnail}
              enablePreview
              resizeMode="cover"
            />
          ) : (
            <Pressable
              onPress={() => Linking.openURL(`${message.fileUrl}`)}
              style={[
                styles.thumbnail,
                styles.fileTile,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                },
              ]}
            >
              <Typography weight={Weight.bold}>FILE</Typography>
            </Pressable>
          ))}
        {message.isLoading && <TypingIndicator />}
        {message.text && (
          <Typography
            style={[
              styles.text,
              { color: isUser || isDark ? baseColors.white : baseColors.black },
            ]}
          >
            {message.text}
          </Typography>
        )}
      </View>
    </View>
  );
};

export const AiChatBubble = memo(ChatBubbleComponent, (prev, next) => {
  return (
    prev.message.id === next.message.id &&
    prev.message.text === next.message.text &&
    prev.message.isLoading === next.message.isLoading &&
    prev.message.fileUrl === next.message.fileUrl &&
    prev.message.role === next.message.role
  );
});

export default AiChatBubble;

const styles = StyleSheet.create({
  copyBtn: {
    position: "absolute",
    top: 0,
    right: 0,
    padding: 15,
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
    position: "relative",
  },

  userBubble: {
    backgroundColor: "#10A37F",
    borderTopRightRadius: 4,
  },

  assistantBubble: {
    borderTopLeftRadius: 4,
    paddingTop: 30,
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
});
