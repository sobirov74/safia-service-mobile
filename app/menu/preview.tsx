import { menuRequestMutation } from "@/api/menu";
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
  amount: string;
};

export default function Page() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = menuRequestMutation();
  const {
    category_id,
    branch_id,
    branch_name,
    extra_phone,
    description,
    category_name,
    deadline_hours,
    amount,
  } = useLocalSearchParams<SearchParams>();

  const handleRequest = () => {
    mutate(
      {
        type_id: category_id,
        branch_id,
        branch_name,
        extra_phone,
        comment: description,
        amount: Number(amount),
      },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.request_num,
              create_request_path: "/menu/create-request",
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
      <MainHeader title={t("menu_requests")} />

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
            label={t("menu_requests")}
            data={{
              created_at: today.toDateString(),
              // product_name,
              category: {
                deadline_hours: +deadline_hours,
                name: category_name,
              },
              extra_phone,
              description: `${description}\n${t("quantity")}: ${amount}`,
            }}
            fullView
            departmentName={t("menu_requests")}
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
