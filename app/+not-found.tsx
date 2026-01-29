import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";

import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { useTranslation } from "react-i18next";

export default function NotFoundScreen() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <>
      <MainHeader title="404" />
      <PageContainer
        hasFlatlist
        style={{ marginVertical: "auto", height: "100%" }}
      >
        <WhiteContainer style={styles.container}>
          <BaseImage
            source={require("@/assets/images/developing.png")}
            style={{ height: 200, width: 200 }}
          />
          <Typography
            weight={Weight.bold}
            style={{ fontSize: 30, textAlign: "center" }}
          >
            {t("in_developing_stage")}
          </Typography>
          <MainButton
            style={{ width: "100%", marginTop: 20 }}
            title={t("to_main")}
            size="large"
            onPress={() => router.dismissTo("/(tabs)")}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    marginVertical: "auto",
  },
  link: {
    paddingVertical: 15,
  },
});
