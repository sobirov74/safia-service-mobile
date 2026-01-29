import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import WebView from "react-native-webview";

const Page = () => {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const { uri } = useLocalSearchParams<{ uri: string }>();
  const isDark = colorScheme === "dark";

  return (
    <>
      <MainHeader title={t("catalog")} />

      <View
        style={{
          flex: 1,
          backgroundColor: isDark ? baseColors.black : baseColors.baseBg,
        }}
      >
        <WhiteContainer style={{ height: "100%", width: "100%" }}>
          <WebView
            source={{
              uri: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                uri,
              )}`,
            }}
            // style={{ height: "100%", width: "100%" }}
            startInLoadingState
            renderLoading={() => <Loading visible />}
          />
        </WhiteContainer>
      </View>

      {/* <View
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
        <MainButton title={t("to_next")} size="large" onPress={handleShare} />
      </View> */}
    </>
  );
};

export default Page;
