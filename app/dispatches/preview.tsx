import { dispatchRequestMutation } from "@/api/dispatches";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import OrderItem from "@/components/ui/OrderItem";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { BaseError } from "@/types/base";
import toast from "@/utils/toast";
import { yearMonthDate } from "@/utils/vars";
import dayjs from "dayjs";
import { router, useLocalSearchParams } from "expo-router";

import { useTranslation } from "react-i18next";
import { View } from "react-native";

const today = new Date();

type SearchParams = {
  position_id: string;
  position_name: string;
  shift: string;
  branch_id: string;
  branch_name: string;
  client_name: string;
  extra_phone: string;
  description: string;
  workDay: string;
  files: string;
  product_name: string;
  client_id: string;
};

export default function Page() {
  const colorScheme = useColorScheme();

  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = dispatchRequestMutation();
  const {
    position_id,
    branch_id,
    branch_name,
    extra_phone,
    description,
    files,
    position_name,
    workDay,
    client_name,
    shift,
    client_id,
  } = useLocalSearchParams<SearchParams>();
  const uploaded_files = JSON.parse(files) as string[];

  const handleRequest = () => {
    mutate(
      {
        position_id,
        branch_id,
        branch_name,
        client_phone: extra_phone,
        description,
        photo: uploaded_files[0],
        work_day: dayjs(workDay).format(yearMonthDate),
        shift: +shift,
        client_name,
        client_id,
      },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.request_num,
              create_request_path: "/dispatches/create-request",
            },
          });
        },
        onError: (e: BaseError) => {
          toast(e.response?.data?.detail || e.message);
        },
      },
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
            label={t("dispatches")}
            data={{
              created_at: today.toDateString(),
              category: {
                name: position_name,
              },
              ...(!!uploaded_files?.length && {
                file: uploaded_files.map((item, idx) => ({
                  file_path: item,
                  id: idx.toString(),
                })),
              }),
              extra_phone,
              description,
            }}
            fullView
            departmentName={t("dispatches")}
            colorScheme={colorScheme}
          />
        </View>
      </PageContainer>

      <View
        style={[
          blockShadow,
          {
            padding: 16,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <MainButton size="large" title={t("approve")} onPress={handleRequest} />
      </View>
    </>
  );
}
