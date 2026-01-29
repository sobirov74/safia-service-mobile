import { getMyItRequest, itUpdateRequestMutation } from "@/api/it";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import OrderItem from "@/components/ui/OrderItem";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useFocusedEffect } from "@/hooks/useFocusedEffect";
import { BaseError } from "@/types/base";
import { ItUpdateRequestBody } from "@/types/it";
import { enableConfirm, RequestStatus } from "@/utils/statuses";
import toast from "@/utils/toast";
import { useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { RefreshControl, View } from "react-native";

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { id } = useLocalSearchParams<{
    id: string;
    request_num: string;
  }>();

  const { data, isLoading, isFetching, refetch } = getMyItRequest({ id });
  const { isPending, mutate } = itUpdateRequestMutation();

  const handleRequest = (body: ItUpdateRequestBody) => {
    mutate(
      { ...body, id },
      {
        onSuccess: () => {
          refetch();
        },
        onError: (e: BaseError) => toast(e.response?.data?.detail || e.message),
      }
    );
  };

  useFocusedEffect(() => {
    refetch();
  }, []);

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={`${t("request")} №${data?.request_num}`} />

      <PageContainer>
        <RefreshControl refreshing={isFetching} onRefresh={refetch} />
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
              departmentName={t("it_tech_support")}
              data={data}
              colorScheme={colorScheme}
              fullView
            >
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
                    onPress={() =>
                      handleRequest({ status: RequestStatus.reopened })
                    }
                  />
                  <MainButton
                    style={{ flex: 1 }}
                    loading={isPending}
                    title={t("approve")}
                    onPress={() =>
                      handleRequest({ status: enableConfirm[data.status] })
                    }
                  />
                </View>
              )}
            </OrderItem>
          )}
        </View>
      </PageContainer>
    </>
  );
}
