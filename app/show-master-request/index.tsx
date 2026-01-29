import {
  allRequestMutation,
  commentMutation,
  getMasterRequest,
} from "@/api/all-requests";
import { getMe } from "@/api/me";
import NavigateIcon from "@/assets/icons/navigate-arrow.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { MainImagePicker } from "@/components/ImagePicker";
import Loading from "@/components/Loader";
import MainTextArea from "@/components/MainTextArea";
import MyBottomSheet from "@/components/MyBottomSheet";
import { OpenMapBtn } from "@/components/OpenMapBtn";
import MastersOrderItem from "@/components/ui/MastersOrderItem";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import queryClient from "@/utils/query-client";
import { masterUrls } from "@/utils/spheres";
import { RequestStatus } from "@/utils/statuses";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, useColorScheme, View } from "react-native";
import { RefreshControl } from "react-native-gesture-handler";

export type Params = {
  id: string;
  is_task: string;
};

const enabledAction: Record<number, boolean> = {
  [RequestStatus.accepted]: true,
  [RequestStatus.new]: true,
  [RequestStatus.postponed]: true,
  [RequestStatus.reopened]: true,
};

enum ModalType {
  comment = "comment",
  report = "report",
}

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const sheetRef = useRef<BottomSheetModal>(null);
  const [uploaded_files, $uploaded_files] = useState<string[]>([]);
  const commentRef = useRef(null);
  const commentVal = useRef("");
  const [modalType, $modalType] = useState<ModalType>();

  const handleModal = (modal: ModalType) => {
    $modalType(modal);
    handlePresentModalPress();
  };

  const { isPending, mutate } = allRequestMutation();
  const { isPending: commentLoading, mutate: postComment } = commentMutation();

  const { id, is_task } = useLocalSearchParams<Params>();

  const { data: me } = getMe({ enabled: false });
  const master = me?.master?.at(0);
  const department_id = master?.department_id || "";
  const url = masterUrls[department_id]?.[!!is_task ? "task_url" : "item_url"]!;

  const { data, isLoading, refetch, isRefetching } = getMasterRequest({
    enabled:
      (!!department_id && !!id) ||
      (!!is_task && !!masterUrls[department_id]?.task_url),
    url,
    id,
  });

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleRequest = () => {
    if (modalType === ModalType.report) {
      mutate(
        {
          status: RequestStatus.done_waiting,
          id: data?.id!,
          url,
          ...(uploaded_files.length && { photo_report: uploaded_files.at(0) }),
          ...(!!commentVal.current && { comment_report: commentVal.current }),
        },
        {
          onSuccess: (data) => {
            queryClient.removeQueries({
              queryKey: !is_task ? ["all-master-requests"] : ["it-my-tasks"],
            });
            queryClient.removeQueries({
              queryKey: ["all-my-requests-count"],
            });
            refetch();

            sheetRef.current?.close();
          },
          onError: (e) => {
            toast(e.message);
          },
        }
      );
    }
    if (modalType === ModalType.comment) {
      postComment(
        {
          request_id: data?.id!,
          url: masterUrls[department_id]?.comment_url!,
          ...(uploaded_files.length && { photo: uploaded_files.at(0) }),
          ...(!!commentVal.current && { comment: commentVal.current }),
        },
        {
          onSuccess: (data) => {
            queryClient.removeQueries({
              queryKey: !is_task ? ["all-master-requests"] : ["it-my-tasks"],
            });
            queryClient.removeQueries({
              queryKey: ["all-my-requests-count"],
            });
            refetch();

            sheetRef.current?.close();
          },
          onError: (e) => {
            toast(e.message);
          },
        }
      );
    }
  };

  const renderComment = useMemo(() => {
    return (
      <MainTextArea
        label={t("finished_work_comment")}
        placeholder={t("input")}
        forwardedRef={commentRef}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current]);

  return (
    <>
      <Loading visible={isLoading} />
      <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
      {/* Bottom Tab */}
      <MyBottomSheet snapPoints={["100%", "100%"]} sheetRef={sheetRef}>
        <BottomSheetHeader
          onClose={handleCloseModal}
          label={`${t("client_request")} №${data?.request_num}`}
        />
        <WhiteContainer style={{ width: "100%", paddingTop: 0 }}>
          <MainImagePicker onChange={(e) => $uploaded_files(e)} />
        </WhiteContainer>

        <WhiteContainer style={{ width: "100%", paddingTop: 0 }}>
          {renderComment}
        </WhiteContainer>
        <View
          style={[
            styles.bottomTabBtn,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <MainButton
            style={{ width: "100%" }}
            size="large"
            title={t("handle_request")}
            onPress={handleRequest}
          />
        </View>
      </MyBottomSheet>

      {/* Header */}
      <MainHeader
        title={
          is_task ? `№${data?.number}` : `${t("request")} №${data?.request_num}`
        }
      />

      <PageContainer>
        <WhiteContainer>
          {!!data && (
            <MastersOrderItem
              colorScheme={colorScheme}
              fullView
              departmentName={
                (is_task ? data.created_by_name : data.category?.name) || ""
              }
              label={is_task ? `№${data.number}` : undefined}
              data={data}
              onNavigate={
                masterUrls[department_id].dept_name === "it"
                  ? () => handleModal(ModalType.comment)
                  : undefined
              }
              navigateLabel="leave_comment"
            />
          )}
        </WhiteContainer>
      </PageContainer>

      <View
        style={{
          padding: 16,
          gap: 12,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          flexDirection: "row",
          ...blockShadow,
        }}
      >
        <MainButton
          style={{ flex: 1 }}
          disabled={!enabledAction[data?.status!]}
          loading={isPending || commentLoading}
          size="large"
          title={t("handle_request")}
          onPress={() => handleModal(ModalType.report)}
        />
        {data?.latitude && data?.longitude && (
          <OpenMapBtn
            latitude={data?.latitude}
            longitude={data?.longitude}
            style={[
              styles.msg,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
            ]}
          >
            <NavigateIcon />
          </OpenMapBtn>
        )}
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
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
  msg: {
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    width: 50,
    ...blockShadow,
  },
  container: {
    flex: 1,
  },
  bottomTabBtn: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 28,
    gap: 12,
    flexDirection: "row",
    ...blockShadow,
  },
});
