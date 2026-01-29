import SafiaLogoIcon from "@/assets/icons/safia-logo.svg";
import { BaseImage } from "@/components/BaseImage";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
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
      <MainHeader title={t("infocenter")} />

      <PageContainer>
        <WhiteContainer>
          <View style={styles.topBox}>
            <Pressable
              // key={idx}
              onPress={() => router.push("/knowledge-base")}
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                borderRadius: 20,
                padding: 16,
                flex: 4,
                gap: 8,
                // minWidth: SCREEN_WIDTH > 600 ? 400 : 150,
              }}
            >
              <Typography style={styles.title}>
                {t("knowledge_center")}
              </Typography>
              <Typography type="secondary" style={styles.descr}>
                {t("knowledge_center_descr")}
              </Typography>

              <BaseImage
                source={require("@/assets/images/infocenter1.png")}
                style={{
                  height: 60,
                  width: 60,
                  transform: [{ rotate: "5deg" }],
                  alignSelf: "flex-end",
                }}
              />
            </Pressable>

            <View style={styles.right}>
              <Pressable
                onPress={() => router.push("/branches/regions")}
                style={{
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                  borderRadius: 20,
                  padding: 16,
                  flex: 3,
                  gap: 8,
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View>
                  <Typography style={styles.title}>
                    {t("branch_addresses")}
                  </Typography>
                  <Typography style={styles.descr} type="secondary">
                    {t("all_locations")}
                  </Typography>
                </View>
                <BaseImage
                  source={require("@/assets/images/infocenter2.png")}
                  style={{
                    height: 55,
                    width: 55,
                    alignSelf: "flex-end",
                  }}
                />
              </Pressable>
              <Pressable
                // key={idx}
                onPress={() => router.push("/contacts")}
                style={{
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                  borderRadius: 20,
                  padding: 16,
                  flex: 3,
                  gap: 8,
                  flexDirection: "row",
                }}
              >
                <View style={{ flex: 1 }}>
                  <Typography style={styles.title}>{t("contacts")}</Typography>
                  <Typography style={styles.descr} type="secondary">
                    {t("list_contacts")}
                  </Typography>
                </View>
                <BaseImage
                  source={require("@/assets/images/infocenter3.png")}
                  style={{
                    height: 55,
                    width: 55,
                    alignSelf: "flex-end",
                    transform: [{ rotate: "5deg" }],
                  }}
                />
              </Pressable>
            </View>
          </View>

          <Pressable
            // key={idx}
            onPress={() => router.push("/analytics")}
            style={[
              styles.pressable,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <View style={{ flex: 1, maxWidth: "70%" }}>
              <Typography style={styles.title}>{t("analytics")}</Typography>
              <Typography style={styles.descr} type="secondary">
                {t("analytics_descr")}
              </Typography>
            </View>
            <BaseImage
              source={require("@/assets/images/infocenter4.png")}
              style={{
                height: 100,
                width: 100,
                alignSelf: "flex-end",
              }}
            />
          </Pressable>
          <Pressable
            // key={idx}
            onPress={() => router.push("/qa")}
            style={[
              styles.pressable,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <View style={{ flex: 1, maxWidth: "70%" }}>
              <Typography style={styles.title}>{t("qa")}</Typography>
              <Typography style={styles.descr} type="secondary">
                {t("qa_descr")}
              </Typography>
            </View>
            <BaseImage
              source={require("@/assets/images/infocenter5.png")}
              style={{
                height: 100,
                width: 100,
                alignSelf: "flex-end",
              }}
            />
          </Pressable>

          <SafiaLogoIcon
            style={{
              marginVertical: 30,
              marginHorizontal: "auto",
              opacity: 0.5,
            }}
            color={"#0000000D"}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  descr: { fontSize: 14 },
  title: { marginBottom: 4, fontSize: 14, fontWeight: "700" },
  topBox: { flex: 12, gap: 12, flexDirection: "row" },
  right: { flex: 8, gap: 12 },
  pressable: {
    borderRadius: 20,
    padding: 16,
    flex: 3,
    gap: 8,
    flexDirection: "row",
    marginTop: 12,
  },
});
