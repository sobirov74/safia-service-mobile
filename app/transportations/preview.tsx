import { transportationRequestMutation } from "@/api/transportation";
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

type SearchParams = {
  category_id: string;
  period_id: string;
  period_name: string;
  category_name: string;
  extra_phone: string;
  description: string;
  amount: string;
  files: string;
  product_name: string;
};

export default function Page() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = transportationRequestMutation();
  const {
    category_id,
    extra_phone,
    description,
    files,
    category_name,
    period_id,
    period_name,
    amount,
    product_name,
  } = useLocalSearchParams<SearchParams>();

  const uploaded_files = JSON.parse(files) as string[];

  const handleRequest = () => {
    mutate(
      {
        department_id: category_id,
        extra_phone,
        period_id,
        items: [
          {
            product: product_name,
            image: uploaded_files.at(0),
            amount: Number(amount),
            comment: description,
          },
        ],
      },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.request_num,
              create_request_path: "/transportations/create-request",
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
            label={t("transportation")}
            data={{
              created_at: dayjs().toISOString(),
              category: {
                deadline_hours: 0,
                name: category_name,
              },
              ...(!!uploaded_files?.length && {
                file: uploaded_files.map((item, idx) => ({
                  file_path: item,
                  id: idx.toString(),
                })),
              }),
              description: `${description}
${t("selected_delivery_period").replace("{num}", period_name)}
${t("quantity")}: ${Number(amount)}
`,
              product_name,
              extra_phone,
            }}
            fullView
            departmentName={t("transportation")}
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
