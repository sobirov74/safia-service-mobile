import { trainingRequestMutation } from "@/api/training";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography, { Weight } from "@/components/Typography";
import OrderItem from "@/components/ui/OrderItem";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import { router, useLocalSearchParams } from "expo-router";

import { useTranslation } from "react-i18next";
import { View } from "react-native";

const today = new Date();

type SearchParams = {
  category_id: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  files: string;
  category_name: string;
  deadline_hours: string;
  shift: string;
  full_name: string;
};

export default function Page() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = trainingRequestMutation();
  const {
    category_id,
    branch_id,
    branch_name,
    extra_phone,
    description,
    files,
    category_name,
    deadline_hours,
    shift,
    full_name,
  } = useLocalSearchParams<SearchParams>();

  const uploaded_files = JSON.parse(files) as string[];

  const handleRequest = () => {
    mutate(
      {
        training_type_id: category_id,
        branch_id,
        branch_name,
        phone_number: extra_phone,
        shift: Number(shift),
        full_name,
        comment: description,
        ...(!!uploaded_files.length && { photo_url: uploaded_files[0] }),
      },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.number,
              create_request_path: "/training/create-request",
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
      <MainHeader title={t("training_requests")} />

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
            label={t("training_requests")}
            data={{
              created_at: today.toDateString(),
              // product_name,
              category: {
                deadline_hours: +deadline_hours,
                name: category_name,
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
            departmentName={t("training_requests")}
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
        <MainButton
          loading={isPending}
          size="large"
          title={t("approve")}
          onPress={handleRequest}
        />
      </View>
    </>
  );
}
