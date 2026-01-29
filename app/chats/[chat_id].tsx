import { WS_URL } from "@/api/base_url";
import { createChatMutation, getChats } from "@/api/chats";
import { getMe } from "@/api/me";
import ArrowIcon from "@/assets/icons/arrow.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import ChatBubble from "@/components/ChatBubble";
import EmptyList from "@/components/EmptyList";
import { FilePickerRef, MainFilePicker } from "@/components/FileUploader";
import MainHeader from "@/components/Header";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useChatSocket } from "@/hooks/useSocket";
import useAuthStore from "@/store/auth";
import { BaseError } from "@/types/base";
import { ChatMessagesRes, ChatsRes, ChatTypes } from "@/types/chats";
import { MessageType } from "@/types/socket";
import queryClient from "@/utils/query-client";
import toast from "@/utils/toast";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

const MIN_HEIGHT = 44;
const MAX_HEIGHT = 140;

enum Content {
  history = "history",
  addOption = "adOption",
}

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const inputRef = useRef<any>(null);
  const inputVal = useRef("");
  const sheetRef = useRef<BottomSheetModal>(null);
  const { data: me } = getMe({});
  const { token } = useAuthStore();

  const { branch } = useAuthStore();
  const [inputHeight, setInputHeight] = useState(MIN_HEIGHT);
  const [isImage, setIsImage] = useState(false);
  const listRef = useRef<FlatList>(null);
  const fileUploadRef = useRef<FilePickerRef>(null);
  const [selectedContent, setSelectedContent] = useState<Content>();
  const [uploadedFiles, setuploadedFiles] = useState<string[]>([]);

  const { chat_id, chat_type, title, dept_id } = useLocalSearchParams<{
    chat_id: string;
    chat_type: ChatTypes;
    title: string;
    dept_id: string;
  }>();

  const { mutate } = createChatMutation();
  const { data: chats } = getChats({
    ...(chat_type !== ChatTypes.all && { chat_type }),
  });

  const chatId = chat_id && chat_id !== "null" ? chat_id : undefined;
  const [selectedConversation, setSelectedConversation] = useState<
    string | undefined
  >(chatId);

  const { messages, sendMessage } = useChatSocket(
    `${WS_URL}/${selectedConversation}?token=${token}`
  );
  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleSelectChat = (item: ChatsRes) => {
    setSelectedConversation(item.chat_id);
    router.setParams({ title: item.title, chat_id: item.chat_id });
    handleCloseModal();
  };

  const handleUploadFile = () => {
    sheetRef.current?.forceClose();
    if (isImage) setIsImage(false);
    if (Keyboard.isVisible()) Keyboard.dismiss();
    fileUploadRef.current?.pickFile();
  };

  const handleSend = useCallback(
    (id?: string) => {
      const content = inputVal.current?.trim();
      if (!content) return;

      if (!id)
        mutate(
          {
            content,
            ...(!!uploadedFiles?.length && { files: uploadedFiles }),
            country_id: branch?.country_id ?? branch?.country_ids?.at(0) ?? "",
            title: title,
            department_id: dept_id,
            chat_type,
            chat_id: id,
          },
          {
            onSuccess: (e) => {
              setSelectedConversation(e.chat_id);
              queryClient.removeQueries({ queryKey: ["chats"] });
            },
            onError: (e: BaseError) => {
              toast(e.response?.data?.detail || e.message);
            },
          }
        );
      else {
        sendMessage({
          type: MessageType.MESSAGE,
          content,
          ...(!!uploadedFiles.length && { files: uploadedFiles }),
        });
      }

      inputRef.current?.clear();
      inputVal.current = "";
      if (!!uploadedFiles.length) setuploadedFiles([]);
    },
    [
      selectedConversation,
      setSelectedConversation,
      isImage,
      uploadedFiles,
      dept_id,
    ]
  );

  const handleFocus = useCallback(() => {
    sendMessage({ type: MessageType.TYPING, is_typing: true });
  }, []);

  const handleBlur = useCallback(() => {
    sendMessage({ type: MessageType.TYPING, is_typing: false });
  }, []);

  const handleReachEnd = useCallback(() => {
    if (Number(messages?.total_pages || 1) > Number(messages?.page || 1))
      sendMessage({
        type: MessageType.GET_HISTORY,
        page: Number(messages?.page || 1) + 1,
      });
  }, [messages?.page]);

  const renderBottomsheet = useMemo(() => {
    return (
      <>
        {selectedContent === Content.history && (
          <>
            <BottomSheetHeader label={t("chats")} onClose={handleCloseModal} />
            <View
              style={[
                styles.historyContainer,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                },
              ]}
            >
              <FlatList
                data={chats?.items}
                keyExtractor={(e, idx) => `${idx}`}
                ListEmptyComponent={<EmptyList />}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={!chats?.items?.length && { flex: 1 }}
                style={{ height: "50%" }}
                renderItem={({ item }) => (
                  <Pressable
                    onPress={() => handleSelectChat(item)}
                    style={{
                      borderBottomColor: !isDark
                        ? baseColors.baseBg
                        : baseColors.black600,
                      ...styles.categoryItem,
                    }}
                  >
                    <Typography>{item.title?.trim()}</Typography>
                    <ArrowIcon color={baseColors.primary} />
                  </Pressable>
                )}
              />
            </View>
          </>
        )}
        {selectedContent === Content.addOption && (
          <>
            <BottomSheetHeader label={t("select")} onClose={handleCloseModal} />
            <View
              style={[
                styles.historyContainer,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                },
              ]}
            >
              <Pressable
                onPress={handleUploadFile}
                style={{
                  borderBottomColor: !isDark
                    ? baseColors.baseBg
                    : baseColors.black600,
                  ...styles.categoryItem,
                }}
              >
                <Typography>{t("upload_file")}</Typography>
                <ArrowIcon color={baseColors.primary} />
              </Pressable>
            </View>
          </>
        )}
      </>
    );
  }, [chats, selectedContent, fileUploadRef.current, chat_type, uploadedFiles]);

  const renderInput = useMemo(() => {
    return (
      <View
        style={[
          styles.inputContainer,
          { backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg },
        ]}
      >
        <MainButton
          title={
            <Ionicons
              name={
                isImage
                  ? "image-outline"
                  : !!uploadedFiles.length
                  ? "file-tray"
                  : "add"
              }
              size={24}
              color={
                isImage
                  ? baseColors.primary
                  : isDark
                  ? baseColors.white
                  : baseColors.black600
              }
            />
          }
          // onPress={() => handlePresentModalPress(Content.addOption)}
          onPress={handleUploadFile}
          style={styles.plusbtn}
          variant="tertiary"
        />

        <TextInput
          multiline
          style={[
            styles.input,
            {
              height: Math.min(Math.max(MIN_HEIGHT, inputHeight), MAX_HEIGHT),
              color: !isDark ? baseColors.black600 : baseColors.baseBg,
            },
          ]}
          onBlur={handleBlur}
          onFocus={handleFocus}
          ref={inputRef}
          onChangeText={(e) => (inputVal.current = e)}
          placeholderTextColor={baseColors.lightTextGray}
          placeholder={t("message")}
          onContentSizeChange={(e) =>
            setInputHeight(e.nativeEvent.contentSize.height)
          }
          textAlignVertical="top"
        />

        <MainButton
          title={<Ionicons name="send" size={20} color={baseColors.primary} />}
          onPress={() => handleSend(selectedConversation)}
          style={styles.btn}
          variant="tertiary"
        />
      </View>
    );
  }, [isImage, isDark, uploadedFiles, selectedConversation]);

  const renderItem = useCallback(
    ({ item }: { item: ChatMessagesRes }) => {
      return (
        <ChatBubble message={item} myId={me?.id!} colorScheme={colorScheme} />
      );
    },
    [colorScheme, me]
  );

  const renderList = useMemo(() => {
    return !messages?.items?.length ? (
      <Pressable onPress={Keyboard.dismiss} style={{ flex: 1, width: "100%" }}>
        <View style={{ flex: 1 }} />
        <Typography
          style={[styles.mainTitle, { flex: 1, textAlign: "center" }]}
          weight={Weight.bold}
        >
          {t("white_msg")}
        </Typography>
      </Pressable>
    ) : (
      <FlatList
        ref={listRef}
        onEndReached={handleReachEnd}
        onEndReachedThreshold={0.5}
        inverted
        data={messages.items}
        keyExtractor={(item) => String(item.message_id)}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingVertical: 12 }}
        style={{ flex: 1, width: "100%" }}
      />
    );
  }, [messages, listRef.current, renderItem]);

  return (
    <>
      <MainHeader title={title || "Chat"} />

      <MyBottomSheet snapPoints={["70%", "70%"]} sheetRef={sheetRef}>
        {renderBottomsheet}
      </MyBottomSheet>

      <KeyboardAvoidingView
        style={{
          flex: 1,
          backgroundColor: isDark ? baseColors.black : baseColors.baseBg,
        }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 10}
      >
        <WhiteContainer style={styles.container}>
          {renderList}
          {renderInput}
        </WhiteContainer>

        <View style={{ display: "none" }}>
          <MainFilePicker
            onChange={(e) => setuploadedFiles(e)}
            ref={fileUploadRef}
            setOnUpload
          />
        </View>
      </KeyboardAvoidingView>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: Platform.OS === "ios" ? 0 : 20,
    paddingHorizontal: 0,
  },
  mainTitle: { fontSize: 22 },
  mainInput: {
    flex: 1,
    width: "100%",
  },
  input: {
    zIndex: 3,
    flex: 1,
    width: "100%",
    marginHorizontal: 8,
    paddingHorizontal: 8,
    paddingVertical: Platform.OS === "ios" ? 12 : 8,
  },
  btn: {
    zIndex: 4,
    borderRadius: 18,
    padding: 10,
    alignSelf: "center",
    // marginBottom: 6,
  },
  plusbtn: {
    borderRadius: 30,
    padding: 6,
    // marginBottom: 6,
  },
  history: {
    padding: 8,
    borderRadius: 16,

    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
    ...blockShadow,
  },
  categoryItem: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    width: "100%",
    borderBottomWidth: 1,
  },
  categorySelect: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    borderRadius: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end", // 🔥 THIS is the key
    padding: 8,
    borderRadius: 30,
  },
  historyContainer: {
    width: "100%",
    height: "85%",
    padding: 16,
    borderRadius: 20,
    flex: 1,
  },
});
