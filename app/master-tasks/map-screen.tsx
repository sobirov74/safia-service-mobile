import {
  allRequestMutation,
  getMasterRequest,
  getMasterRequests,
} from "@/api/all-requests";
import { getMe } from "@/api/me";
import NavigateIcon from "@/assets/icons/navigate-arrow.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { MainImagePicker } from "@/components/ImagePicker";
import Loading from "@/components/Loader";
import MainTextArea from "@/components/MainTextArea";
import MyBottomSheet from "@/components/MyBottomSheet";
import { OpenMapBtn } from "@/components/OpenMapBtn";
import WhiteContainer from "@/components/WhiteContainer";
import MastersOrderItem from "@/components/ui/MastersOrderItem";
import { baseColors } from "@/constants/Colors";
import { blockShadow } from "@/constants/block-shadow";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { RequestFilters } from "@/types/all-requests";
import queryClient from "@/utils/query-client";
import { masterUrls } from "@/utils/spheres";
import { RequestStatus } from "@/utils/statuses";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import WebView from "react-native-webview";
import { SortingTypes } from ".";

const enabledAction: Record<number, boolean> = {
  [RequestStatus.accepted]: true,
  [RequestStatus.new]: true,
  [RequestStatus.postponed]: true,
  [RequestStatus.reopened]: true,
};

type Props = {
  selectedSort?: SortingTypes;
};

const MapScreen = ({ selectedSort }: Props) => {
  const { t } = useTranslation();
  const webviewRef = useRef(null);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { filter, is_task } = useLocalSearchParams<{
    param_id: string;
    filter: RequestFilters;
    is_task: string;
  }>();
  const { data: me } = getMe({});
  const master = me?.master?.at(0);
  const department_id = master?.department_id || "";
  const itemUrl = masterUrls[department_id].item_url;
  const sheetRef = useRef<BottomSheetModal>(null);
  const expenseSheetRef = useRef<BottomSheetModal>(null);
  const [selected_id, $selected_id] = useState<string>();
  const { isPending, mutate } = allRequestMutation();
  const [uploaded_files, $uploaded_files] = useState<string[]>([]);
  const commentRef = useRef(null);
  const commentVal = useRef("");

  const { data, isLoading } = getMasterRequests({
    enabled:
      (!!department_id && !!master?.id) ||
      (!!is_task && !!masterUrls[department_id]?.task_url),
    url: masterUrls[department_id]?.[is_task ? "task_url" : "url"]!,
    master_id: master?.id,
    filter,
    ...(!!selectedSort?.value && { order_by: selectedSort?.value }),
  });

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleExpenseModal = useCallback(() => {
    expenseSheetRef.current?.present();
  }, []);

  const {
    data: request,
    isLoading: requestLoading,
    refetch,
  } = getMasterRequest({
    enabled: !!itemUrl && !!selected_id,
    url: itemUrl,
    id: selected_id!,
  });

  const coords = JSON.stringify(
    data?.flatMap((item) => {
      if (item.latitude == null || item.longitude == null) {
        return []; // drop this item
      }
      return [[item.latitude, item.longitude, item.id]];
    })
  );

  const handleMessage = (event: any) => {
    const dataFromWeb = event.nativeEvent.data;
    $selected_id(dataFromWeb);
    handlePresentModalPress();
  };

  const handleRequest = () => {
    mutate(
      {
        status: RequestStatus.done_waiting,
        id: selected_id!,
        url: itemUrl,
        ...(uploaded_files.length && { photo_report: uploaded_files.at(0) }),
        ...(!!commentVal.current && { comment_report: commentVal.current }),
      },
      {
        onSuccess: (data) => {
          queryClient.removeQueries({
            queryKey: ["all-master-requests"],
          });
          queryClient.removeQueries({
            queryKey: ["all-my-requests-count"],
          });
          refetch();

          expenseSheetRef.current?.close();
          sheetRef.current?.close();
        },
        onError: (e) => {
          toast(e.message);
        },
      }
    );
  };

  const renderComment = useMemo(() => {
    return (
      <MainTextArea
        label={t("finished_work_comment")}
        placeholder={t("input")}
        forwardedRef={commentRef}
        onChangeText={(e) => (commentVal.current = e)}
        style={{ height: 120, paddingVertical: 12 }}
      />
    );
  }, [commentVal.current]);

  return (
    <>
      <Loading visible={requestLoading} />
      <MyBottomSheet snapPoints={["95%", "95%"]} sheetRef={sheetRef}>
        <BottomSheetHeader
          label={`${t("request")} №${request?.request_num}`}
          onClose={handleCloseModal}
        />

        <WhiteContainer>
          {request && (
            <MastersOrderItem
              data={request}
              colorScheme={colorScheme}
              departmentName={request.category?.name || ""}
              fullView
            />
          )}
        </WhiteContainer>

        <View
          style={{
            padding: 16,
            gap: 12,
            backgroundColor: isDark ? baseColors.black : baseColors.white,
            flexDirection: "row",
            ...blockShadow,
          }}
        >
          <MainButton
            style={{ flex: 1 }}
            disabled={!enabledAction[request?.status!]}
            // loading={isPending}
            size="large"
            title={t("handle_request")}
            onPress={handleExpenseModal}
          />
          {request?.latitude && request?.longitude && (
            <OpenMapBtn
              latitude={request?.latitude}
              longitude={request?.longitude}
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
      </MyBottomSheet>

      {/* Bottom Tab */}
      <MyBottomSheet snapPoints={["70%", "70%"]} sheetRef={expenseSheetRef}>
        <BottomSheetHeader
          onClose={() => expenseSheetRef.current?.close()}
          label={`${t("client_request")} №${request?.request_num}`}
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
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            },
          ]}
        >
          <MainButton
            style={{ width: "100%" }}
            size="large"
            loading={isPending}
            title={t("handle_request")}
            onPress={handleRequest}
          />
        </View>
      </MyBottomSheet>
      <WebView
        style={{ zIndex: 1000 }}
        containerStyle={{ zIndex: 1000 }}
        ref={webviewRef}
        source={{
          uri: `https://admin.service.safiabakery.uz/tg/collector/ymaps-coordinates?coords=${coords}`,
        }}
        javaScriptEnabled
        domStorageEnabled
        scalesPageToFit={false} // Important for gesture zooming
        startInLoadingState
        originWhitelist={["*"]}
        overScrollMode="never"
        androidHardwareAccelerationDisabled={false}
        allowsInlineMediaPlayback
        useWebKit
        nestedScrollEnabled={true}
        // 🟡 Extra zoom-related config
        injectedJavaScript={`
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'viewport');
        meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
        document.getElementsByTagName('head')[0].appendChild(meta);
        true;
      `}
        onMessage={handleMessage}
      />
    </>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  msg: {
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    width: 50,
    ...blockShadow,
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
