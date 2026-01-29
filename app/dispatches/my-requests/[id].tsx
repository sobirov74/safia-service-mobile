import {
  dispatchRateMutation,
  getMyDispatchesRequest,
  useUpdateDispatchRequestMutation,
} from "@/api/dispatches";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import OrderReview from "@/components/OrderReview";
import Typography from "@/components/Typography";
import OrderItem from "@/components/ui/OrderItem";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { BaseError } from "@/types/base";
import { enableConfirm, RequestStatus } from "@/utils/statuses";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { RefreshControl, StyleSheet, View } from "react-native";

type SubmitType = { rate?: number; comment?: string; status?: RequestStatus };

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { id } = useLocalSearchParams<{
    id: string;
    request_num: string;
  }>();
  const sheetRef = useRef<BottomSheetModal>(null);
  const [mounted, setMounted] = useState(false);

  const { mutate, isPending } = dispatchRateMutation();
  const { mutate: submitRequest, isPending: requestSubmitting } =
    useUpdateDispatchRequestMutation();

  const { data, isLoading, refetch, isRefetching } = getMyDispatchesRequest({
    id,
  });

  const onSubmit = (val: SubmitType) => {
    submitRequest(
      {
        id,
        status: val.status,
      },
      {
        onSuccess: (data) => {
          sheetRef.current?.close();
          refetch();
        },
        onError: (e: BaseError) => {
          const detail = e.response?.data?.detail;
          toast(typeof detail === "string" ? detail : e.message);
        },
      },
    );
  };

  const leaveRate = (val: SubmitType) => {
    mutate(
      {
        id: data?.id!,
        rating: Number(val.rate),
        ...(!!val.comment && { rating_comment: val.comment }),
      },
      {
        onSuccess: (data) => {
          sheetRef.current?.close();
          refetch();
        },
        onError: (e: BaseError) => toast(e.response?.data?.detail || e.message),
      },
    );
  };

  const openHeavy = () => {
    if (!mounted) {
      setMounted(true);

      // wait for mount before calling ref
      requestAnimationFrame(() => {
        sheetRef.current?.present();
      });
    } else {
      sheetRef.current?.present();
    }
  };

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={`${t("request")} №${data?.request_num}`} />
      {data?.status === RequestStatus.done && mounted && !data.rating && (
        <OrderReview
          onSubmit={leaveRate}
          sheetRef={sheetRef}
          loading={isPending}
        />
      )}

      <PageContainer>
        <RefreshControl onRefresh={refetch} refreshing={isRefetching} />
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
              departmentName={t("dispatches")}
              data={{
                ...data,
                description: `${data.description}\n${
                  !!data.rating ? `${t("rating")}: ${data.rating}` : ""
                }\n${
                  !!data.rating_comment
                    ? `${t("review")}: ${data.rating_comment}`
                    : ""
                }`,
              }}
              colorScheme={colorScheme}
              fullView
            >
              {!!data.employee?.name && (
                <View
                  style={[
                    styles.row,
                    {
                      borderBottomColor: Colors[colorScheme || "light"].border,
                    },
                  ]}
                >
                  <Typography>{t("employee_name")}:</Typography>

                  <Typography
                    style={{ flexWrap: "wrap", flex: 1, textAlign: "right" }}
                    numberOfLines={2}
                  >
                    {data.employee.name}
                  </Typography>
                </View>
              )}
              {!!enableConfirm[data.status] && (
                <View style={{ flexDirection: "row", gap: 12 }}>
                  <MainButton
                    style={{
                      flex: 1,
                      borderColor: Colors[colorScheme || "light"].border,
                      borderWidth: 1,
                    }}
                    loading={isPending}
                    variant="tertiary"
                    title={t("deny")}
                    onPress={() => onSubmit({ status: RequestStatus.reopened })}
                  />
                  <MainButton
                    style={{ flex: 1 }}
                    loading={isPending}
                    title={t("approve")}
                    onPress={() =>
                      onSubmit({ status: enableConfirm[data.status] })
                    }
                  />
                </View>
              )}
              {data?.status === RequestStatus.done && !data.rating && (
                <MainButton
                  style={{ width: "100%" }}
                  title={t("leave_rate")}
                  onPress={openHeavy}
                />
              )}
            </OrderItem>
          )}
        </View>
      </PageContainer>
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 8,
    borderBottomWidth: 1,
    gap: 16,
  },
});
