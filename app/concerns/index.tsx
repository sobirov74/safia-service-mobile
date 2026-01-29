import InfoIcon from "@/assets/icons/info.svg";
import MyOrdersIcon from "@/assets/icons/my-orders.svg";
import ReglamentIcon from "@/assets/icons/reglament.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <>
      <MainHeader title={t("concerns")} />

      <PageContainer style={{ minHeight: "100%", flex: 1 }}>
        <BaseImage
          source={"files/static/somenameties.png"}
          style={{ height: "30%", width: "100%", minHeight: 300 }}
        />

        <View
          style={[
            {
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            },
            styles.mainBlock,
          ]}
        >
          <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
            {t("concerns")}
          </Typography>

          <Typography style={{ marginTop: 8 }}>
            {t("knowledge_center_descr")}
          </Typography>

          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginTop: 40,
              flexBasis: 1,
            }}
          >
            <Pressable
              onPress={() => router.push("/concerns/my-requests")}
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 20,

                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  height: 50,
                  width: 50,

                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 16,
                  ...blockShadow,
                }}
              >
                <MyOrdersIcon />
              </View>

              <Typography
                style={{ marginTop: 30, textAlign: "center", fontSize: 14 }}
              >
                {t("my_orders")}
              </Typography>
            </Pressable>

            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/reglaments",
                })
              }
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 20,

                justifyContent: "center",
                alignItems: "center",
                flex: 1,
              }}
            >
              <View
                style={{
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  height: 50,
                  width: 50,

                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 16,
                  ...blockShadow,
                }}
              >
                <ReglamentIcon />
              </View>

              <Typography
                style={{ marginTop: 30, textAlign: "center", fontSize: 14 }}
              >
                {t("reglament")}
              </Typography>
            </Pressable>

            <Pressable
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 20,
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
              onPress={() =>
                router.push({
                  pathname: "/concerns/my-tasks",
                  params: { department: t("concerns") },
                })
              }
            >
              <View
                style={{
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  height: 50,
                  width: 50,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 16,
                  ...blockShadow,
                }}
              >
                <InfoIcon />
              </View>

              <Typography
                style={{ marginTop: 30, textAlign: "center", fontSize: 14 }}
              >
                {t("my_tasks")}
              </Typography>
            </Pressable>
          </View>
        </View>
      </PageContainer>

      <View
        style={{
          padding: 16,
          position: "absolute",
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          bottom: 0,
          left: 0,
          right: 0,
          ...blockShadow,
        }}
      >
        <MainButton
          size="large"
          title={t("create_order")}
          onPress={() => router.push("/concerns/create-request")}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  mainBlock: {
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -50,
    height: "100%",
    paddingBottom: 60,
    ...blockShadow,
  },
});

export default Page;
