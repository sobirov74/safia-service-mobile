import { getMyHrRequest } from "@/api/hr-registration";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import HrRegistrationFiles from "@/components/ui/HrRegistrationFiles";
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

  const { data, isLoading } = getMyHrRequest({ id });
  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={`${t("request")} №${data?.request_num}`} />

      <PageContainer hasFlatlist>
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
              departmentName={t("hr_registration")}
              data={{
                ...data,
                description: `${t("employee_name")}: ${data.client_name}${
                  data.description ? data.description : ""
                }`,
              }}
              colorScheme={colorScheme}
              fullView
            >
              {data.files && <HrRegistrationFiles files={data.files} />}
            </OrderItem>
          )}
        </View>
      </PageContainer>
    </>
  );
}
