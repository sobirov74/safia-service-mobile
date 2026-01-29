import {
  concernRequestConfirmMutation,
  getMyConcernRequest,
} from "@/api/concerns";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MainTextArea from "@/components/MainTextArea";
import MyBottomSheet from "@/components/MyBottomSheet";
import OrderItem from "@/components/ui/OrderItem";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { BaseError } from "@/types/base";
import { ConcernStatus } from "@/types/concerns";
import queryClient from "@/utils/query-client";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const [selectedBtn, setSelectedBtn] = useState(false);
  const { id } = useLocalSearchParams<{
    id: string;
    request_num: string;
  }>();

  const { data, isLoading, refetch } = getMyConcernRequest({ id });

  const { mutate, isPending } = concernRequestConfirmMutation();

  const commentRef = useRef<any>(null);
  const commentsVal = useRef<string>("");
  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback((confirm: boolean) => {
    sheetRef.current?.present();
    commentRef.current?.focus();
    setSelectedBtn(confirm);
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleConfirm = useCallback(() => {
    if (!!commentsVal.current)
      mutate(
        {
          comment: commentsVal.current,
          confirmed: selectedBtn,
          id,
        },
        {
          onSuccess: () => {
            refetch();
            queryClient.removeQueries({ queryKey: ["concerns-requests"] });
            sheetRef.current?.close();
          },
          onError: (e: BaseError) =>
            toast(e.response?.data?.detail || e.message),
        }
      );
  }, [commentsVal.current]);

  const renderComment = useMemo(() => {
    return (
      <MainTextArea
        label={t("leave_comment")}
        placeholder={t("input")}
        forwardedRef={commentRef}
        onChangeText={(t) => (commentsVal.current = t)}
        style={{ height: 120, paddingVertical: 12 }}
      />
    );
  }, [commentsVal.current]);

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={`${t("request")} №${data?.request_num}`} />

      <MyBottomSheet sheetRef={sheetRef} snapPoints={["80%", "80%"]}>
        <BottomSheetHeader
          label={t("leave_comment")}
          onClose={handleCloseModal}
        />

        <View
          style={{
            borderRadius: 20,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            height: "90%",
          }}
        >
          {renderComment}
        </View>
        <View
          style={[
            styles.bottomBtn,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <MainButton
            size="large"
            loading={isPending}
            title={t("approve")}
            onPress={handleConfirm}
          />
        </View>
      </MyBottomSheet>

      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {data && (
            <OrderItem
              departmentName={t("concerns")}
              data={{
                ...data,
                status: data.state,
                file: data.files?.map((file_path) => ({ file_path })),
              }}
              colorScheme={colorScheme}
              fullView
            >
              <View style={styles.btnBlock}>
                {data?.state === ConcernStatus.WAITING_FOR_CONFIRM && (
                  <MainButton
                    size="small"
                    variant="secondary"
                    textStyle={{ color: baseColors.white }}
                    style={[
                      {
                        backgroundColor: Colors[colorScheme || "light"].danger,
                      },
                    ]}
                    title={t("deny")}
                    onPress={() => handlePresentModalPress(false)}
                  />
                )}
              </View>
            </OrderItem>
          )}
        </View>
      </PageContainer>

      {data?.state === ConcernStatus.WAITING_FOR_CONFIRM && (
        <View
          style={[
            styles.bottomBtn,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <MainButton
            size="large"
            title={t("approve")}
            onPress={() => handlePresentModalPress(true)}
          />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  bottomBtn: {
    padding: 16,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    ...blockShadow,
  },
  btnBlock: {
    width: "100%",
    gap: 8,
    paddingHorizontal: 4,
  },
  hideButton: {
    alignSelf: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    elevation: 2,
  },
  hideText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
