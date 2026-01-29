import {
  feedbackArchieveMutation,
  getFeedbackArchieveTypes,
} from "@/api/tasker";
import DangerIcon from "@/assets/icons/cross-danger.svg";
import WarnRedIcon from "@/assets/icons/danger-info.svg";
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
import ImagePreview from "@/components/ImagePreviewer";
import Loading from "@/components/Loader";
import MainTextArea from "@/components/MainTextArea";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import TeskerStatuses from "@/components/ui/TeskerStatuses";
import { VideoPreview } from "@/components/VideoPreviewer";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors, Colors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { BaseError } from "@/types/base";
import { FeedbackArchieveBody } from "@/types/tasker";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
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
  Pressable,
  RefreshControl,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";

// Statuses:
// 0 = Не обработан
// 1 = Прошёл
// 2 = Не прошёл
// 3 = Пропущен
// 4 = Предупреждение

enum ModalType {
  select_type = "select_type",
  image = "image",
  video = "video",
  comment = "comment",
}

const disableEdit: Record<number, boolean> = {
  [2]: true,
};

const ContentLabels: any = {
  [ModalType.image]: {
    icon: <ImageIcon color={baseColors.primary} />,
    label: "photo",
  },
  [ModalType.video]: {
    icon: <VideoIcon color={baseColors.primary} />,
    label: "video",
  },
  [ModalType.comment]: {
    icon: <VideoIcon color={baseColors.primary} />,
    label: "",
  },
};
interface StateBody {
  image?: string[];
  video?: string[];
  comments?: string;
  status?: number;
}

const isMedia: Record<string, boolean> = {
  [ModalType.video]: true,
  [ModalType.image]: true,
};

const modalTitle: Record<ModalType, string> = {
  [ModalType.comment]: "comments",
  [ModalType.image]: "photo",
  [ModalType.video]: "video",
  [ModalType.select_type]: "select_type",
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

export default function Page() {
  const { t } = useTranslation();
  const { branch } = useAuthStore();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [showPreviewImg, setShowPreviewImg] = useState<string[]>();
  const [showPreviewVideo, setShowPreviewVideo] = useState<string[]>();

  const [selectedTask, setSelectedTask] = useState<TaskType>();
  const [currentContent, setCurrentContent] = useState<ModalType>();
  const [stateBody, setStateBody] = useState<StateBody>({});
  const commentsRef = useRef<any>(null);
  const commentsVal = useRef<string>("");
  const [submitting, setSubmitting] = useState(false);
  const sheetRef = useRef<BottomSheetModal>(null);

  const handleUpdateBody = useCallback(
    ({ status: _, ...item }: StateBody) => {
      setStateBody((prev) => ({ ...prev, ...item }));
    },
    [stateBody]
  );

  const { mutate, isPending } = feedbackArchieveMutation();

  const { date, child } = useLocalSearchParams<{
    start_date: string;
    finish_date: string;
    id: string;
    date: string;
    child: string;
  }>();

  const statusObj: Record<number, { icon: ReactNode; label: string }> = {
    [1]: { icon: <SuccessIcon />, label: "passed" },
    [2]: {
      icon: <DangerIcon color={Colors[colorScheme || "light"].danger} />,
      label: "expired",
    },
    [3]: { icon: <WarnIcon />, label: "to_pass" },
    [4]: { icon: <WarnRedIcon />, label: "to_pass" },
  };

  const { data, isLoading, isFetching, refetch } = getFeedbackArchieveTypes({
    branch_id: branch?.id!,
    enabled: !!branch?.id && !!date,
    id: child,
    created_at: date,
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

  const handleSubmit = async (task_id?: string) => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const res = selectedTask?.result_types;
      const comment = commentsVal.current || undefined;
      const body: FeedbackArchieveBody = {
        sphere: !!branch?.is_factory ? "factory" : "retail",
        tz: branch?.timezone,
        id: task_id || selectedTask?.id!,
        ...(!!comment && { comments: comment }),
        ...stateBody,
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
            loading={isPending}
            title={t("approve")}
            onPress={handleSubmit}
          />
        </View>
      </MyBottomSheet>

      <PageContainer style={{ position: "relative" }} hasFlatlist>
        <WhiteContainer style={{ paddingBottom: 70 }}>
          <FlatList
            showsVerticalScrollIndicator={false}
            style={styles.hFull}
            contentContainerStyle={!data?.results?.length && styles.hFull}
            ListEmptyComponent={<EmptyList />}
            keyExtractor={(_, idx) => `${idx}`}
            ListFooterComponent={<TeskerStatuses />}
            refreshControl={
              <RefreshControl refreshing={isFetching} onRefresh={refetch} />
            }
            data={data?.results}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.item,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <View style={styles.row}>
                  <Typography style={{ maxWidth: "80%" }}>
                    {item.task_name}
                  </Typography>
                  <View style={styles.arrow}>
                    {statusObj[item.status]?.icon}
                  </View>
                </View>

                {!!item.files?.result &&
                  Object.entries(item.files?.result).map(([ftype, value]) => (
                    <Fragment key={ftype}>
                      <View
                        style={{
                          borderBottomColor:
                            Colors[colorScheme || "light"].border,
                          borderBottomWidth: 1,
                          marginVertical: 16,
                        }}
                      />
                      <View style={styles.row} key={ftype}>
                        <Typography type="secondary">
                          {t(ContentLabels[ftype]?.label)}:
                        </Typography>
                        <Pressable
                          onPress={() =>
                            ftype === "image"
                              ? setShowPreviewImg(value)
                              : setShowPreviewVideo(value)
                          }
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
                          {ContentLabels[ftype]?.icon}
                        </Pressable>
                      </View>
                    </Fragment>
                  ))}
                {!!item.comment && (
                  <Fragment>
                    <View
                      style={{
                        borderBottomColor:
                          Colors[colorScheme || "light"].border,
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
                        <Typography>{item.comment}</Typography>
                      </View>
                    </View>
                  </Fragment>
                )}

                {!!disableEdit[item.status] &&
                  item.id &&
                  !Object.keys(item.feedback_files || {})?.length &&
                  !item.feedback && (
                    <>
                      <View
                        style={{
                          borderBottomColor:
                            Colors[colorScheme || "light"].border,
                          borderBottomWidth: 1,
                          marginVertical: 16,
                        }}
                      />
                      <MainButton
                        variant="tertiary"
                        title={t("give_feedback")}
                        onPress={() =>
                          handlePresentModalPress({
                            id: item.id,
                            result_types: item?.result_types?.success as any,
                            modalType: ModalType.select_type,
                            // status: item.status,
                          })
                        }
                      />
                    </>
                  )}
              </View>
            )}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
}

const styles = StyleSheet.create({
  arrow: {
    borderRadius: 8,
    height: 32,
  },
  hideButton: {
    position: "absolute",
    bottom: -30,
    alignSelf: "center",
  },
  hideText: {
    color: "#fff",
    fontWeight: "bold",
  },

  typeItem: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 16,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },

  item: {
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  hFull: { height: "100%" },
  text: { flex: 1 },
  row: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  percent: {
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    gap: 12,
  },
  dateTop: {
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginBottom: 12,
    alignSelf: "center",
  },

  bottom: {
    padding: 16,
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    ...blockShadow,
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
  statusArrow: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 4,
  },
  bottomItem: {
    justifyContent: "space-between",
  },
});

// const eee = {
//   id: "019a906d-c97a-7f06-8ca4-069b508be351",
//   task_name: "Чистота",
//   result_types: {
//     failure: {
//       optional: { text: true, audio: false, image: false, video: false },
//       required: { text: false, audio: false, image: false, video: false },
//     },
//     success: {
//       optional: { text: true, audio: false, image: false, video: false },
//       required: { text: false, audio: false, image: false, video: false },
//     },
//   },
//   result_files: {},
//   feedback_files: {},
//   files: null,
//   created_at: "2025-11-17T06:08:25.466454+00:00",
//   comment: "",
//   warning: "",
//   feedback: "Vvvvbb",
//   review: "",
//   status: 2,
//   user_name: "Аудитор филиалов",
//   changed_by: "Zenit planshet",
//   mark: 0,
// };
