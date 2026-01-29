import { getDailyCheckList, taskMutation } from "@/api/tasker";
import DangerIcon from "@/assets/icons/cross-danger.svg";
import ImageIcon from "@/assets/icons/image.svg";
import WarnIcon from "@/assets/icons/info-warn.svg";
import PencilIcon from "@/assets/icons/pencil.svg";
import SuccessIcon from "@/assets/icons/tick-success.svg";
import VideoIcon from "@/assets/icons/video.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainImagePicker from "@/components/filePickerWithCamera";
import MainHeader from "@/components/Header";
import ImagePreview from "@/components/ImagePreviewer";
import Loading from "@/components/Loader";
import MainTextArea from "@/components/MainTextArea";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import { VideoPreview } from "@/components/VideoPreviewer";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useProgressViewOffset } from "@/hooks/useProgressView";
import useAuthStore from "@/store/auth";
import { BaseError } from "@/types/base";
import { TaskBody } from "@/types/tasker";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useMutationState } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import {
  Fragment,
  ReactNode,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";

enum ModalType {
  select_type = "select_type",
  image = "image",
  video = "video",
  comment = "comment",
}

const isMedia: Record<string, boolean> = {
  [ModalType.video]: true,
  [ModalType.image]: true,
};

interface TaskType {
  modalType?: ModalType;
  id?: string;
  comment?: string;
  images?: string[];
  videos?: string[];
  result_types?: {
    optional?: {
      optional: boolean;
      text: boolean;
      image: boolean;
      video: boolean;
      audio: boolean;
      any: boolean;
    };
    required?: {
      optional: boolean;
      text: boolean;
      image: boolean;
      video: boolean;
      audio: boolean;
      any: boolean;
    };
  };
}

const modalTitle: Record<ModalType, string> = {
  [ModalType.comment]: "comments",
  [ModalType.image]: "photo",
  [ModalType.video]: "video",
  [ModalType.select_type]: "select_type",
};

interface StateBody {
  image?: string[];
  video?: string[];
  comments?: string;
  status?: number;
}

const DailyTasks = () => {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [selectedTask, setSelectedTask] = useState<TaskType>();
  const [currentContent, setCurrentContent] = useState<ModalType>();
  const sheetRef = useRef<BottomSheetModal>(null);
  const [stateBody, setStateBody] = useState<StateBody>({});
  const commentsRef = useRef<any>(null);
  const commentsVal = useRef<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [showPreviewImg, setShowPreviewImg] = useState<string[]>();
  const [showPreviewVideo, setShowPreviewVideo] = useState<string[]>();
  const progressOffset = useProgressViewOffset();

  const mutationState = useMutationState({
    filters: { mutationKey: ["files_mutation"] },
    select: (mutation) => mutation?.state?.status === "pending", // Select the 'pending' status as a boolean
  });
  const fileUploading = mutationState?.some(Boolean);

  const { mutate, isPending } = taskMutation();

  const handleUpdateBody = useCallback(
    (item: StateBody) => {
      setStateBody((prev) => ({ ...prev, ...item }));
    },
    [stateBody]
  );

  const statusObj: Record<number, { icon: ReactNode; label: string }> = {
    [0]: { icon: <WarnIcon />, label: "to_pass" },
    [1]: { icon: <SuccessIcon />, label: "passed" },
    [2]: {
      icon: <DangerIcon color={Colors[colorScheme || "light"].danger} />,
      label: "expired",
    },
  };

  const { data, isLoading, isFetching, refetch } = getDailyCheckList({
    id: id!,
    enabled: !!id,
    tz: branch?.timezone,
    branch_id: branch?.id,
  });

  const renderComment = useMemo(() => {
    return (
      <MainTextArea
        label={t("leave_comment")}
        placeholder={t("input")}
        autoFocus
        forwardedRef={commentsRef}
        defaultValue=""
        btnStyle={styles.hideButton}
        onChangeText={(t) => (commentsVal.current = t)}
        style={{ height: 120, paddingVertical: 12 }}
      />
    );
  }, [commentsVal.current]);

  const renderImage = useMemo(() => {
    if (!!showPreviewImg?.length)
      return (
        <ImagePreview
          visible={!!showPreviewImg?.length}
          images={showPreviewImg!}
          initialIndex={0}
          onRequestClose={() => setShowPreviewImg(undefined)}
        />
      );
  }, [showPreviewImg]);

  const renderVideo = useMemo(() => {
    if (!!showPreviewVideo?.length)
      return (
        <VideoPreview
          visible={!!showPreviewVideo?.length}
          videos={showPreviewVideo!}
          initialIndex={0}
          onRequestClose={() => setShowPreviewVideo(undefined)}
        />
      );
  }, [showPreviewVideo]);

  const renderContent = useMemo(() => {
    const res = selectedTask?.result_types;
    if (currentContent === ModalType.image)
      return (
        <MainImagePicker
          mode="photo"
          uploadOnChange
          onChange={(image) => handleUpdateBody({ image: image.uploaded })}
        />
      );

    if (currentContent === ModalType.video)
      return (
        <MainImagePicker
          mode="video"
          uploadOnChange
          onChange={(video) => handleUpdateBody({ video: video.uploaded })}
        />
      );

    if (currentContent === ModalType.comment)
      return (
        <View
          style={{
            borderRadius: 20,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderComment}
        </View>
      );

    if (currentContent === ModalType.select_type)
      return (
        <Pressable
          onPress={() => setCurrentContent(ModalType.image)}
          style={{ gap: 8 }}
        >
          {(res?.optional?.image ||
            res?.required?.image ||
            res?.optional?.any ||
            res?.required?.any) && (
            <View
              style={[
                styles.typeItem,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View style={styles.row}>
                <Typography
                  weight={res?.required?.image ? Weight.bold : Weight.normal}
                >
                  {res?.required?.image && (
                    <Typography weight={Weight.bold}> ✸ </Typography>
                  )}
                  {t("photo")}
                </Typography>
                {!!stateBody?.image?.length && (
                  <View style={{ paddingLeft: 10 }}>
                    <SuccessIcon />
                  </View>
                )}
              </View>
              <ImageIcon color={isDark ? baseColors.white : baseColors.black} />
            </View>
          )}

          {(res?.optional?.video ||
            res?.required?.video ||
            res?.optional?.any ||
            res?.required?.any) && (
            <Pressable
              onPress={() => setCurrentContent(ModalType.video)}
              style={[
                styles.typeItem,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View style={styles.row}>
                <Typography
                  weight={res?.required?.video ? Weight.bold : Weight.normal}
                >
                  {res?.required?.video && (
                    <Typography weight={Weight.bold}> ✸ </Typography>
                  )}
                  {t("video")}
                </Typography>
                {!!stateBody?.video?.length && (
                  <View style={{ paddingLeft: 10 }}>
                    <SuccessIcon />
                  </View>
                )}
              </View>
              <VideoIcon color={isDark ? baseColors.white : baseColors.black} />
            </Pressable>
          )}

          {(res?.optional?.text ||
            res?.required?.text ||
            res?.optional?.any ||
            res?.required?.any) && (
            <Pressable
              onPress={() => {
                setCurrentContent(ModalType.comment);
                commentsVal.current = selectedTask?.comment || "";
              }}
              style={[
                styles.typeItem,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View style={styles.row}>
                <Typography
                  weight={res?.required?.text ? Weight.bold : Weight.normal}
                >
                  {res?.required?.text && (
                    <Typography weight={Weight.bold}> ✸ </Typography>
                  )}
                  {t("comments")}
                </Typography>
                {!!stateBody?.comments?.length && (
                  <View style={{ paddingLeft: 10 }}>
                    <SuccessIcon />
                  </View>
                )}
              </View>
              <PencilIcon
                color={isDark ? baseColors.white : baseColors.black}
              />
            </Pressable>
          )}
        </Pressable>
      );
  }, [selectedTask, t, colorScheme, currentContent, renderComment, stateBody]);

  const renderList = useMemo(() => {
    return (
      <FlatList
        showsVerticalScrollIndicator={false}
        keyExtractor={(e) => e.id!}
        progressViewOffset={progressOffset}
        ListEmptyComponent={<EmptyList />}
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetch} />
        }
        data={data?.tasks}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              const result = item.results;
              handlePresentModalPress({
                id: item.id,
                result_types: item?.result_types?.success,
                images: result?.image,
                videos: result?.video,
                comment: result?.comments,
                modalType: ModalType.select_type,
                ...(result?.comments && {
                  comment: result?.comments,
                }),
                ...(result?.image && {
                  images: result?.image,
                }),
                ...(result?.video && {
                  videos: result?.video,
                }),
              });
            }}
            disabled={!!item.status}
            style={[
              styles.item,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <View
              style={[
                styles.topItem,
                {
                  borderBottomColor: Colors[colorScheme || "light"].border,
                },
              ]}
            >
              <Typography style={{ maxWidth: "80%" }} weight={Weight.bold}>
                {item?.title}
              </Typography>
              <View style={styles.arrow}>{statusObj[item.status!]?.icon}</View>
            </View>
            {item.results?.image && (
              <Fragment>
                <View
                  style={{
                    borderBottomColor: Colors[colorScheme || "light"].border,
                    borderBottomWidth: 1,
                    marginVertical: 16,
                  }}
                />
                <View style={styles.itemsRow}>
                  <Typography type="secondary">{t("photo")}:</Typography>
                  <Pressable
                    onPress={() => setShowPreviewImg(item.results?.image)}
                    style={[
                      styles.percent,
                      {
                        backgroundColor: isDark
                          ? baseColors.black800
                          : baseColors.white,
                      },
                    ]}
                  >
                    <Typography>{t("to_open")}</Typography>
                    <ImageIcon color={baseColors.primary} />
                  </Pressable>
                </View>
              </Fragment>
            )}
            {item.results?.video && (
              <Fragment>
                <View
                  style={{
                    borderBottomColor: Colors[colorScheme || "light"].border,
                    borderBottomWidth: 1,
                    marginVertical: 16,
                  }}
                />
                <View style={styles.itemsRow}>
                  <Typography type="secondary">{t("photo")}:</Typography>
                  <Pressable
                    onPress={() => setShowPreviewVideo(item.results?.video)}
                    style={[
                      styles.percent,
                      {
                        backgroundColor: isDark
                          ? baseColors.black800
                          : baseColors.white,
                      },
                    ]}
                  >
                    <Typography>{t("to_open")}</Typography>
                    <ImageIcon color={baseColors.primary} />
                  </Pressable>
                </View>
              </Fragment>
            )}

            {!!item?.results?.comments && (
              <Fragment>
                <View
                  style={{
                    borderBottomColor: Colors[colorScheme || "light"].border,
                    borderBottomWidth: 1,
                    marginVertical: 16,
                  }}
                />
                <View style={[styles.bottomItem]}>
                  <Typography type="secondary">{t("comments")}:</Typography>

                  <View
                    style={[
                      styles.statusArrow,
                      {
                        backgroundColor: isDark
                          ? baseColors.black800
                          : baseColors.white,
                      },
                    ]}
                  >
                    <Typography>{item?.results?.comments}</Typography>
                  </View>
                </View>
              </Fragment>
            )}
          </Pressable>
        )}
        ListFooterComponent={
          <View style={{ gap: 4 }}>
            <View style={{ flexDirection: "row" }}>
              <WarnIcon />
              <Typography> - {t("not_handled")}</Typography>
            </View>
            <View style={{ flexDirection: "row" }}>
              <SuccessIcon />
              <Typography> - {t("passed")}</Typography>
            </View>
            <View style={{ flexDirection: "row" }}>
              <DangerIcon color={Colors[colorScheme || "light"].danger} />
              <Typography> - {t("expired")}</Typography>
            </View>
          </View>
        }
      />
    );
  }, [data?.tasks, colorScheme, t, progressOffset, isFetching]);

  const handleSubmit = async (task_id?: string) => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const res = selectedTask?.result_types;
      const comment = commentsVal.current || undefined;
      const body: TaskBody = {
        sphere: !!branch?.is_factory ? "factory" : "retail",
        branch_id: branch?.id!,
        branch_name: branch?.name!,
        tz: branch?.timezone,
        task_id: task_id || selectedTask?.id!,
        ...(!!comment && { comments: comment }),
        ...stateBody,
        ...(currentContent === ModalType.select_type && { status: 1 }),
      };

      if (currentContent === ModalType.comment) {
        handleUpdateBody({ comments: commentsVal.current });
        commentsVal.current = "";
        setCurrentContent(ModalType.select_type);
      } else if (!!currentContent && isMedia[currentContent]) {
        setCurrentContent(ModalType.select_type);
      } else {
        if (
          currentContent === ModalType.select_type &&
          ((!stateBody?.comments && !!res?.required?.text) ||
            (!stateBody?.video?.length && !!res?.required?.video) ||
            (!stateBody?.image?.length && !!res?.required?.image))
        )
          toast(t("fill_required_fields"));
        else {
          mutate(body, {
            onSuccess: async () => {
              sheetRef.current?.close();
              refetch();
              setCurrentContent(undefined);
              setStateBody({});
              commentsVal.current = "";
            },

            onError: (e: BaseError) => {
              toast(e?.response?.data?.detail || e.message);
            },
          });
        }
      }
    } catch (e) {
      toast(JSON.stringify(e));
    } finally {
      setSubmitting(false);
    }
  };

  const handlePresentModalPress = useCallback((task: TaskType) => {
    sheetRef.current?.present();
    setSelectedTask(task);
    setCurrentContent(task.modalType);
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
    commentsVal.current = "";
    setSelectedTask(undefined);
  }, []);

  return (
    <>
      <Loading visible={isLoading} />
      {renderImage}
      {renderVideo}
      <MyBottomSheet sheetRef={sheetRef} snapPoints={["75%", "75%"]}>
        <BottomSheetHeader
          label={t(currentContent ? modalTitle[currentContent] : "")}
          onClose={handleCloseModal}
        />

        <View
          style={{
            ...whiteBlock,
            height: "90%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderContent}
        </View>
        <View
          style={[
            styles.bottomButton,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <MainButton
            loading={isPending || fileUploading}
            title={
              currentContent === ModalType.select_type
                ? t("to_close_task")
                : t("approve")
            }
            onPress={handleSubmit}
          />
        </View>
      </MyBottomSheet>

      <MainHeader title={data?.name} />
      <PageContainer hasFlatlist>
        <WhiteContainer>{renderList}</WhiteContainer>
      </PageContainer>
    </>
  );
};

export default DailyTasks;

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  itemsRow: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  hideButton: {
    position: "absolute",
    bottom: -30,
    alignSelf: "center",
  },
  hFull: { height: "100%" },
  typeItem: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 16,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  middleBlock: {
    padding: 8,
    borderRadius: 16,
    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
    ...blockShadow,
  },
  item: {
    borderRadius: 20,
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 16,
  },
  icons: {
    gap: 16,
    alignItems: "center",
    flexDirection: "row",
  },
  arrow: {
    borderRadius: 8,
    height: 32,
  },
  statusArrow: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 4,
  },
  bottomItem: {
    justifyContent: "space-between",
  },
  topItem: {
    justifyContent: "space-between",
    flexDirection: "row",
    paddingBottom: 12,
    // borderBottomWidth: 1,
    // marginBottom: 16,
  },
  bottomButton: {
    width: "100%",
    padding: 16,
    borderRadius: 20,
    bottom: 12,
    position: "absolute",
    left: 0,
    right: 0,
    ...blockShadow,
  },
  percent: {
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    gap: 12,
    alignSelf: "flex-start",
  },
});
