import { cctvRequestMutation } from "@/api/cctv";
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
import dayjs from "dayjs";
import { router, useLocalSearchParams } from "expo-router";

import { useTranslation } from "react-i18next";
import { View } from "react-native";

const today = new Date();

type SearchParams = {
  branch_id: string;
  branch_name: string;
  description: string;
  extra_phone: string;
  start_time: string;
  finish_time: string;
  country_id: string;
  files: string;
};

export default function Page() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = cctvRequestMutation();
  const {
    branch_id,
    branch_name,
    description,
    extra_phone,
    start_time,
    finish_time,
    country_id,
    files,
  } = useLocalSearchParams<SearchParams>();

  const uploaded_files = JSON.parse(files) as string[];

  const handleRequest = () => {
    mutate(
      {
        branch_id,
        branch_name,
        description,
        country_id,
        extra_phone,
        from_view_time: start_time,
        to_view_time: finish_time,
        files: uploaded_files,
      },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.id,
              create_request_path: "/cctv/create-request",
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
            label={t("cctv")}
            data={{
              extra_phone,
              created_at: today.toDateString(),
              ...(!!uploaded_files?.length && {
                file: uploaded_files.map((item, idx) => ({
                  file_path: item,
                  id: idx.toString(),
                })),
              }),
              description: `${description}
${t("start")}: ${dayjs(start_time).format("DD.MM.YY / HH:mm")}
${t("end")}: ${dayjs(finish_time).format("DD.MM.YY / HH:mm")}
`,
            }}
            fullView
            departmentName={t("cctv")}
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
