import { aiConversationMutation, getAiChat, getAiChats } from "@/api/ai-chat";
import ArrowIcon from "@/assets/icons/arrow.svg";
import HistoryIcon from "@/assets/icons/book.svg";
import AiChatBubble from "@/components/AiChatBubble";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import EmptyList from "@/components/EmptyList";
import { FilePickerRef, MainFilePicker } from "@/components/FileUploader";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import usePermissionStore from "@/store/permisison";
import { ChatMessage, ConversationsRes } from "@/types/ai-chats";
import { BaseError } from "@/types/base";
import { Permissions } from "@/utils/permissions";
import toast from "@/utils/toast";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { router } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import NavigateArrowIcon from "@/assets/icons/navigate-arrow.svg";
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

const loadingMessage: ChatMessage = {
  id: "loading",
  role: "assistant",
  text: "",
  isLoading: true,
};

const MIN_HEIGHT = 44;
const MAX_HEIGHT = 140;

enum Content {
  history = "history",
  adOption = "adOption",
}

const AiChat = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const inputRef = useRef<any>(null);
  const inputVal = useRef("");
  const sheetRef = useRef<BottomSheetModal>(null);
  const { data: history } = getAiChats({});
  const [inputHeight, setInputHeight] = useState(MIN_HEIGHT);
  const [selectedConversation, setSelectedConversation] = useState<string>();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isImage, setIsImage] = useState(false);
  const listRef = useRef<FlatList>(null);
  const fileUploadRef = useRef<FilePickerRef>(null);
  const [selectedContent, setSelectedContent] = useState<Content>();
  const [uploadedFiles, setuploadedFiles] = useState<string[]>([]);
  const { permissions } = usePermissionStore();

  const { mutate } = aiConversationMutation();
  const { data, isRefetching } = getAiChat({
    conversation_id: selectedConversation,
    enabled: !!selectedConversation,
  });

  const handlePresentModalPress = useCallback(
    (modal: Content) => {
      sheetRef.current?.present();
      setSelectedContent(modal);
      if (isImage) toggleImage();
    },
    [isImage]
  );

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const toggleImage = () => {
    handleCloseModal();
    setIsImage((prev) => !prev);
  };

  const handleSelectChat = (item: ConversationsRes) => {
    setSelectedConversation(item.id);
    handleCloseModal();
  };

  const handleUploadFile = () => {
    handleCloseModal();
    if (isImage) setIsImage(false);
    fileUploadRef.current?.pickFile();
  };

  // Clipboard.setStringAsync

  const handleSend = useCallback(
    (id?: string) => {
      if (!inputVal.current?.trim()) return;

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "user",
          text: inputVal.current?.trim(),
          ...(!!uploadedFiles.length && { fileUrl: uploadedFiles.at(-1) }),
        },
        loadingMessage,
      ]);
      inputRef.current?.clear();

      mutate(
        {
          content: inputVal.current?.trim(),
          generate_image: isImage,
          ...(!!id && {
            conversation_id: id,
          }),
          ...(!!uploadedFiles?.length && { file_path: uploadedFiles.at(-1) }),
        },
        {
          onSuccess: (e) => {
            setSelectedConversation(
              e.assistant_message?.conversation_id || e.conversation?.id
            );

            if (!!e.assistant_message?.id && !!e.assistant_message?.content) {
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === "loading"
                    ? {
                        id: e.assistant_message?.id!,
                        role: "assistant",
                        text: e.assistant_message?.content!,
                        ...(!!e.assistant_message?.file_url && {
                          fileUrl: e.assistant_message?.file_url,
                        }),
                      }
                    : msg
                )
              );
            }
          },
          onSettled: () => {
            if (!!uploadedFiles.length) setuploadedFiles([]);
          },
          onError: (e: BaseError) => {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === "loading"
                  ? {
                      id: Date.now().toString(),
                      role: "assistant",
                      text: e.response?.data?.detail || e.message,
                    }
                  : msg
              )
            );

            toast(e.message);
          },
        }
      );
    },
    [
      selectedConversation,
      setSelectedConversation,
      setMessages,
      isImage,
      uploadedFiles,
    ]
  );

  const renderBottomsheet = useMemo(() => {
    return (
      <>
        {selectedContent === Content.history && (
          <>
            <BottomSheetHeader
              label={t("history")}
              onClose={handleCloseModal}
            />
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
                data={history}
                keyExtractor={(e, idx) => `${idx}`}
                ListEmptyComponent={<EmptyList />}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={!history?.length && { flex: 1 }}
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
        {selectedContent === Content.adOption && (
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
                onPress={toggleImage}
                style={{
                  borderBottomColor: !isDark
                    ? baseColors.baseBg
                    : baseColors.black600,
                  ...styles.categoryItem,
                }}
              >
                <Typography>{t("generate_image")}</Typography>
                <ArrowIcon color={baseColors.primary} />
              </Pressable>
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
  }, [history, selectedContent, setuploadedFiles, fileUploadRef]);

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
          onPress={() => handlePresentModalPress(Content.adOption)}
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
          ref={inputRef}
          onChangeText={(e) => (inputVal.current = e)}
          placeholderTextColor={baseColors.lightTextGray}
          placeholder={t("ask_anything")}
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

  const renderItem = useCallback(({ item }: { item: ChatMessage }) => {
    return <AiChatBubble message={item} />;
  }, []);

  const renderList = useMemo(() => {
    return !messages.length ? (
      <Pressable onPress={Keyboard.dismiss} style={{ flex: 1, width: "100%" }}>
        <View style={{ flex: 1 }} />
        <Typography
          style={[styles.mainTitle, { flex: 1, textAlign: "center" }]}
          weight={Weight.bold}
        >
          {t("how_to_help")}
        </Typography>
      </Pressable>
    ) : (
      <FlatList
        ref={listRef}
        style={{ flex: 1, width: "100%" }}
        inverted
        data={[...messages].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 12 }}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={12}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
      />
    );
  }, [messages, listRef.current, renderItem]);

  useEffect(() => {
    if (!!data?.messages?.length) {
      const msg: ChatMessage[] = data?.messages?.map((item) => ({
        id: item.id,
        role: item.role,
        text: item.content,
        ...(item.file_path && { fileUrl: item.file_path }),
      }));

      setMessages(msg);
    }
  }, [data?.messages]);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => {
      listRef.current?.scrollToEnd({ animated: true });
    });

    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      listRef.current?.scrollToEnd({ animated: true });
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  if (!permissions?.has(Permissions.ai_chat))
    return router.navigate("/+not-found");

  return (
    <>
      <Loading visible={isRefetching} />
      <MainHeader
        title={"AI Chat"}
        rightChild={
          <Pressable
            onPress={() => handlePresentModalPress(Content.history)}
            style={[
              blockShadow,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
              styles.history,
            ]}
          >
            <HistoryIcon color={isDark ? baseColors.white : baseColors.black} />
          </Pressable>
        }
      />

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
          />
        </View>
      </KeyboardAvoidingView>
    </>
  );
};

export default AiChat;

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
