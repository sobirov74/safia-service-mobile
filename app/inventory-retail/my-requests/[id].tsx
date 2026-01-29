import {
  getMyInvRetailRequest,
  invRetailUpdateRequestMutation,
} from "@/api/inventory";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import OrderItem from "@/components/ui/OrderItem";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { BaseError } from "@/types/base";
import { InventoryUpdateRequestBody } from "@/types/inventory";
import { enableConfirm, RequestStatus } from "@/utils/statuses";
import toast from "@/utils/toast";
import { useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { id } = useLocalSearchParams<{
    id: string;
    request_num: string;
  }>();

  const { data, isLoading, refetch } = getMyInvRetailRequest({ id });
  const { mutate, isPending } = invRetailUpdateRequestMutation();

  const handleRequest = (body: InventoryUpdateRequestBody) => {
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

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={`${t("request")} №${data?.request_num}`} />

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
              departmentName={t("inventory_retail")}
              data={{
                ...data,
                file: data.files,
                products: data.expense?.map((item) => ({
                  count: item.amount,
                  id: item.product?.id,
                  name: item.product?.name,
                  image: item?.product?.image,
                })),
              }}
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
