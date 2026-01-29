import { getFeedbackArchieveTypes } from "@/api/tasker";
import DangerIcon from "@/assets/icons/cross-danger.svg";
import WarnRedIcon from "@/assets/icons/danger-info.svg";
import ImageIcon from "@/assets/icons/image.svg";
import WarnIcon from "@/assets/icons/info-warn.svg";
import SuccessIcon from "@/assets/icons/tick-success.svg";
import VideoIcon from "@/assets/icons/video.svg";
import { ConfirmModal } from "@/components/ConfirmModal";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import ImagePreview from "@/components/ImagePreviewer";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import TeskerStatuses from "@/components/ui/TeskerStatuses";
import { VideoPreview } from "@/components/VideoPreviewer";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors, Colors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { useLocalSearchParams } from "expo-router";
import { Fragment, ReactNode, useMemo, useState } from "react";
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

export default function Page() {
  const { t } = useTranslation();
  const { branch } = useAuthStore();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [showPreviewImg, setShowPreviewImg] = useState<string[]>();
  const [showPreviewVideo, setShowPreviewVideo] = useState<string[]>();
  const [selectedWarn, setSelectedWarn] = useState<string>();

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

  const renderConfirmModal = useMemo(() => {
    return (
      <ConfirmModal
        visible={!!selectedWarn}
        title={t("warning")}
        confirmText={t("to_close")}
        onConfirm={() => setSelectedWarn(undefined)}
      >
        <View
          style={[
            styles.warnContent,
            styles.item,
            {
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            },
          ]}
        >
          <WarnRedIcon />
          <Typography>{selectedWarn}</Typography>
        </View>
      </ConfirmModal>
    );
  }, [selectedWarn, colorScheme, t]);

  return (
    <>
      <Loading visible={isLoading} />
      {renderImage}
      {renderVideo}
      {renderConfirmModal}

      <PageContainer style={{ position: "relative" }} hasFlatlist>
        <WhiteContainer style={{ paddingBottom: 70 }}>
          <FlatList
            showsVerticalScrollIndicator={false}
            style={styles.hFull}
            contentContainerStyle={!data?.results?.length && styles.hFull}
            ListEmptyComponent={<EmptyList />}
            keyExtractor={(_, idx) => `${idx}`}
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
                  <View style={styles.row}>
                    <Pressable
                      style={styles.arrow}
                      onPress={() => setSelectedWarn(item.warning)}
                      disabled={item.status !== 4}
                    >
                      {statusObj[item.status]?.icon}
                    </Pressable>
                  </View>
                </View>

                {!!item.files?.result &&
                  Object.entries(item.files?.result).map(
                    ([ftype, value]) =>
                      !!value?.length && (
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
                      )
                  )}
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
              </View>
            )}
            ListFooterComponent={<TeskerStatuses />}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
}

const styles = StyleSheet.create({
  warnContent: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    width: "100%",
  },
  arrow: {
    borderRadius: 8,
    height: 24,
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
