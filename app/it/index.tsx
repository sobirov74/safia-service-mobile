import { getDepartment } from "@/api/departments";
import CallingIcon from "@/assets/icons/calling.svg";
import InfoIcon from "@/assets/icons/info.svg";
import MyOrdersIcon from "@/assets/icons/my-orders.svg";
import ReglamentIcon from "@/assets/icons/reglament.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, View } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isLoading } = getDepartment({ id });

  if (isLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={data?.title}
        rightChild={
          <Pressable
            onPress={() =>
              Linking.openURL(`tel:${data?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`),
              )
            }
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer style={{ minHeight: "100%", flex: 1 }}>
        <BaseImage
          source={data?.image || ""}
          style={{ height: "30%", width: "100%", minHeight: 250 }}
        />

        <View
          style={{
            padding: 16,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            marginTop: -50,
            height: "100%",
            paddingBottom: 60,
            backgroundColor: isDark ? baseColors.black : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
            {data?.title}
          </Typography>

          <Typography style={{ marginTop: 8 }}>{data?.description}</Typography>

          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginTop: 40,
              flexBasis: 1,
            }}
          >
            <Pressable
              onPress={() => router.push("/it/my-requests")}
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
                  params: { department: data?.name },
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
                  pathname: "/instructions",
                  params: { department: data?.name },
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
                {t("instructions")}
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
          onPress={() => router.push("/it/create-request")}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  middleBlock: {
    padding: 8,
    borderRadius: 16,

    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
});

export default Page;
