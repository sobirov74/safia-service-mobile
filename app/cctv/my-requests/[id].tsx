import { getMyCctvRequest } from "@/api/cctv";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import OrderItem from "@/components/ui/OrderItem";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import dayjs from "dayjs";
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

  const { data, isLoading } = getMyCctvRequest({ id });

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
              departmentName={t("cctv")}
              data={{
                ...data,
                description: `${data.description}
${t("start")}: ${dayjs(data.from_view_time).format("DD.MM.YY / HH:mm")}
${t("end")}: ${dayjs(data.to_view_time).format("DD.MM.YY / HH:mm")}
                `,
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
