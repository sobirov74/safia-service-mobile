import { getMyMenu } from "@/api/menu";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import OrderItem from "@/components/ui/OrderItem";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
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

  const { data, isLoading } = getMyMenu({ id });

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader />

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
              departmentName={t("menu_requests")}
              data={{
                ...data,
                category: { name: data.type?.name! },
                description: `${data.comment}\n${t("quantity")}: ${
                  data.amount
                }\n${t("employee_name")}: ${data.client_name}`,
              }}
              colorScheme={colorScheme}
              fullView
            />
          )}
        </View>
      </PageContainer>
    </>
  );
}
