import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { dateTimeFormatWeb } from "@/utils/vars";
import dayjs from "dayjs";
import { useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { request_num } = useLocalSearchParams<{
    id: string;
    request_num: string;
  }>(); // id is always a string
  return (
    <>
      <MainHeader title={`${t("request")} №${request_num}`} />

      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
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
              <Typography>№134562</Typography>
              <MainButton
                onPress={() => null}
                size="small"
                title={t("inventory")}
              />
            </View>
            <View
              style={{
                ...styles.row,
                borderBottomColor: Colors[colorScheme || "light"].border,
              }}
            >
              <Typography>{t("category")}:</Typography>
              <Typography>Холодильник</Typography>
            </View>
            <View
              style={{
                ...styles.row,
                borderBottomColor: Colors[colorScheme || "light"].border,
              }}
            >
              <View
                style={{
                  ...blockShadow,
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
                  ...blockShadow,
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
                  {dayjs().format(dateTimeFormatWeb)}
                </Typography>
              </View>
            </View>
            <View
              style={{
                ...styles.row,
                borderBottomColor: Colors[colorScheme || "light"].border,
              }}
            >
              <Typography>{t("status")}:</Typography>
              <Typography>{t("in_progress")}</Typography>
            </View>

            <View
              style={{
                width: "100%",
                paddingBottom: 8,
              }}
            >
              <Typography>{t("description")}:</Typography>
              <Typography style={{ marginTop: 8 }}>
                {"Выключается через 10 минут"}
              </Typography>
            </View>

            <View
              style={{
                width: "100%",
                paddingBottom: 8,
              }}
            >
              <Typography>{t("inventory")}:</Typography>
              <View
                style={{
                  gap: 8,
                  paddingVertical: 12,
                  borderBottomWidth: 1,
                  borderBottomColor: Colors[colorScheme || "light"].border,
                }}
              >
                {/* item */}
                <View
                  style={{
                    flexDirection: "row",
                    gap: 8,
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <View
                      style={{
                        ...blockShadow,
                        padding: 8,
                        backgroundColor: isDark
                          ? baseColors.black
                          : baseColors.white,
                        borderRadius: 16,
                      }}
                    >
                      <BaseImage
                        enablePreview
                        style={{ height: 40, width: 40 }}
                        source={require("@/assets/images/demo.png")}
                      />
                    </View>

                    <Typography style={{ width: "60%" }}>
                      Холодильный стол POLAIR TD2GN-G
                    </Typography>
                  </View>
                  <View
                    style={{
                      ...blockShadow,
                      padding: 8,
                      backgroundColor: isDark
                        ? baseColors.black
                        : baseColors.white,
                      borderRadius: 16,
                    }}
                  >
                    <Typography>x2</Typography>
                  </View>
                </View>
              </View>

              <View
                style={{
                  width: "100%",
                  paddingBottom: 8,
                  marginTop: 12,
                }}
              >
                <Typography>{t("images")}:</Typography>

                <View style={{ flexDirection: "row", gap: 4 }}>
                  <View
                    style={{
                      position: "relative",
                      borderRadius: 16,
                      overflow: "hidden",
                      ...blockShadow,
                    }}
                  >
                    <BaseImage
                      enablePreview
                      style={{
                        height: 50,
                        width: 50,
                      }}
                      source={require("@/assets/images/demo.png")}
                    />

                    {/* <View
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "#00000066",
                        zIndex: 2,
                         
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <EyeIcon />
                    </View> */}
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </PageContainer>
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
