import { getMyTraining } from "@/api/training";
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

  const { data, isLoading } = getMyTraining({ id });

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={`${t("request")} №${data?.number}`} />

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
              departmentName={t("training_requests")}
              data={{
                ...data,
                status: data.status_code,
                ...(!!data.photo_url && {
                  file: [{ file_path: data.photo_url }],
                }),
                request_num: data.number,
                category: { name: data.training_type?.name! },
                description: `${data.comment}\n${t("shift")}: ${
                  data.shift
                }\n${t("employee_name")}: ${data.full_name}`,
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
