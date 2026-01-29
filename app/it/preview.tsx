import { itRequestMutation } from "@/api/it";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import { dateMonthYear, dateTimeFormatWeb } from "@/utils/vars";
import dayjs from "dayjs";
import { router, useLocalSearchParams } from "expo-router";

import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

type SearchParams = {
  category_id: string;
  branch_id: string;
  branch_name: string;
  extra_phone: string;
  description: string;
  files: string;
  category_name: string;
  deadline_hours: string;
};

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { mutate, isPending } = itRequestMutation();
  const {
    category_id,
    branch_id,
    branch_name,
    extra_phone,
    description,
    files,
    category_name,
    deadline_hours,
  } = useLocalSearchParams<SearchParams>();

  const uploaded_files = JSON.parse(files) as string[];

  const handleRequest = () => {
    mutate(
      {
        category_id,
        branch_id,
        branch_name,
        extra_phone,
        description,
        files: uploaded_files,
      },
      {
        onSuccess: (data) => {
          router.replace({
            pathname: "/success",
            params: {
              request_num: data.request_num,
              create_request_path: "/it/create-request",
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
          <View
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              ...styles.orderItem,
            }}
          >
            <View
              style={{
                ...styles.row,
                borderBottomColor: Colors[colorScheme || "light"].border,
              }}
            >
              <Typography>{t("category")}:</Typography>
              <Typography>{category_name}</Typography>
            </View>
            <View
              style={{
                ...styles.row,
                borderBottomColor: Colors[colorScheme || "light"].border,
              }}
            >
              <View
                style={{
                  ...styles.blockShadow,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  backgroundColor: isDark ? baseColors.black : baseColors.white,
                  borderRadius: 20,
                  flex: 1,
                }}
              >
                <Typography
                  style={{
                    fontSize: 14,
                    color: baseColors.success,
                    marginBottom: 4,
                  }}
                >
                  {t("creating_date")}:
                </Typography>
                <Typography style={{ fontSize: 14 }}>
                  {dayjs().format(dateTimeFormatWeb)}
                </Typography>
              </View>
              <View
                style={{
                  ...styles.blockShadow,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  backgroundColor: isDark ? baseColors.black : baseColors.white,
                  borderRadius: 20,
                  flex: 1,
                }}
              >
                <Typography
                  style={{
                    fontSize: 14,
                    color: Colors[colorScheme || "light"].danger,
                    marginBottom: 4,
                  }}
                >
                  {t("deadline")}:
                </Typography>
                <Typography style={{ fontSize: 14 }}>
                  {dayjs()
                    .add(Number(deadline_hours), "hours")
                    .format(dateMonthYear)}
                </Typography>
              </View>
            </View>

            {extra_phone && (
              <View
                style={{
                  ...styles.row,
                  borderBottomColor: Colors[colorScheme || "light"].border,
                }}
              >
                <Typography>{t("phone_for_call")}:</Typography>
                <Typography>{extra_phone}</Typography>
              </View>
            )}

            <View
              style={{
                width: "100%",
                paddingBottom: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              <Typography>{t("description")}:</Typography>
              <Typography style={{ marginTop: 8 }}>{description}</Typography>
            </View>

            <View
              style={{
                width: "100%",
                paddingBottom: 8,
              }}
            >
              {!!uploaded_files.length && (
                <View
                  style={{
                    width: "100%",
                    paddingBottom: 8,
                    marginTop: 12,
                  }}
                >
                  <Typography>{t("images")}:</Typography>

                  <View style={{ flexDirection: "row", gap: 4 }}>
                    {uploaded_files?.map((item, idx) => (
                      <View
                        key={idx}
                        style={{
                          position: "relative",
                          borderRadius: 16,
                          overflow: "hidden",
                          ...styles.blockShadow,
                        }}
                      >
                        <BaseImage
                          enablePreview
                          style={{
                            height: 50,
                            width: 50,
                          }}
                          source={`${item}`}
                        />
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </View>
          </View>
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
