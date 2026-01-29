import { arsRetailRequestMutation } from "@/api/ars-retail";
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
import { router, useLocalSearchParams } from "expo-router";

import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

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
  product_name: string;
};

export default function Page() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = arsRetailRequestMutation();
  const {
    category_id,
    branch_id,
    branch_name,
    extra_phone,
    description,
    files,
    category_name,
    deadline_hours,
    product_name,
  } = useLocalSearchParams<SearchParams>();

  const uploaded_files = JSON.parse(files) as string[];

  const handleRequest = () => {
    mutate(
      {
        category_id,
        branch_id,
        branch_name,
        extra_phone,
        product_name,
        description,
        files: uploaded_files,
      },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.request_num,
              create_request_path: "/ars-retail/create-request",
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
            label={t("ars_retail")}
            data={{
              created_at: today.toDateString(),
              product_name,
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
            departmentName={t("ars_retail")}
            colorScheme={colorScheme}
          />
        </View>
      </PageContainer>

      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black : baseColors.white,
          ...blockShadow,
        }}
      >
        <MainButton size="large" title={t("approve")} onPress={handleRequest} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: { fontSize: 20, fontWeight: "600" },
  blockShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
  },
  orderItem: {
    borderRadius: 20,

    padding: 12,
    gap: 12,
    alignItems: "flex-start",
    justifyContent: "space-between",
    position: "relative",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 8,
    borderBottomWidth: 1,
    gap: 16,
  },
});
