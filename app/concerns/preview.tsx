import { concernRequestMutation } from "@/api/concerns";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import OrderItem from "@/components/ui/OrderItem";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useTranslation } from "react-i18next";
import { View } from "react-native";

const today = new Date();

type SearchParams = {
  branch_id: string;
  branch_name: string;
  description: string;
  category_id: string;
  category_name: string;
  extra_phone: string;
  contry_id: string;
  files: string;
};

export default function Page() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const router = useRouter();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = concernRequestMutation();
  const { category_name, files, ...others } =
    useLocalSearchParams<SearchParams>();

  const uploaded_files = JSON.parse(files) as string[];

  const handleRequest = () => {
    mutate(
      { files: uploaded_files, ...others },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.request_num,
              create_request_path: "/concerns/create-request",
            },
          });
        },
        onError: (e) => {
          toast(e.message);
        },
      }
    );
  };
  return (
    <>
      <Loading visible={isPending} />
      <MainHeader title={t("create_order")} />

      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold} style={{ marginBottom: 8 }}>
            {t("your_order")}
          </Typography>

          <OrderItem
            label={t("concerns")}
            data={{
              created_at: today.toDateString(),
              category: { name: category_name },
              file: uploaded_files.map((file_path) => ({ file_path })),
              ...others,
            }}
            fullView
            departmentName={t("concerns")}
            colorScheme={colorScheme}
          />
        </View>
      </PageContainer>

      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          ...blockShadow,
        }}
      >
        <MainButton size="large" title={t("approve")} onPress={handleRequest} />
      </View>
    </>
  );
}
