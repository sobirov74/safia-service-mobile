import { getMasterRequest } from "@/api/all-requests";
import { getMe } from "@/api/me";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MastersOrderItem from "@/components/ui/MastersOrderItem";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { masterUrls } from "@/utils/spheres";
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

  const { data: me } = getMe({ enabled: false });
  const master = me?.master?.at(0);
  const department_id = master?.department_id || "";
  const url = masterUrls[department_id]?.item_url!;

  const { data, isLoading, refetch } = getMasterRequest({
    enabled: !!department_id && !!id,
    url,
    id,
  });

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
            <MastersOrderItem
              departmentName={data.category?.name || ""}
              data={data}
              colorScheme={colorScheme}
              fullView
            />
          )}
        </View>
      </PageContainer>
    </>
  );
}
