import { MainButton } from "@/components/Button";
import MainHeader from "@/components/Header";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import * as FileSystem from "expo-file-system";
import { useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import WebView from "react-native-webview";

// const appendParam = (u: string, key: string, val: string | number) => {
//   const [base, hash = ""] = u.split("#"); // keep any original hash
//   const sep = base.includes("?") ? "&" : "?";
//   const withQuery = `${base}${sep}${encodeURIComponent(
//     key
//   )}=${encodeURIComponent(String(val))}`;
//   return hash ? `${withQuery}#${hash}` : withQuery;
// };

const Page = () => {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const {
    uri = "https://docs.google.com/document/d/1XnKRsBawCpuYOC6W7OiSQ6yuqVN9ABOv/edit?usp=sharing&ouid=106827585271235746282&rtpof=true&sd=true",
  } = useLocalSearchParams<{ uri: string }>();
  const isDark = colorScheme === "dark";
  const cb = Date.now(); // or a counter
  // Bust the cache on the *inner* URL (what Google fetches) …
  const innerUrl = `${uri}#cb=${Date.now()}`;
  // …and also on the *outer* viewer URL, just to be safe
  const viewerUrl = useMemo(
    () =>
      `https://docs.google.com/viewer?embedded=true&url=${encodeURIComponent(
        innerUrl
      )}&_cb=${cb}`,
    [innerUrl, cb]
  );

  const handleShare = async () => {
    const isAvailable = await Sharing.isAvailableAsync();

    if (!isAvailable) {
      toast("error");
      return;
    }

    const downloadFile = FileSystem.createDownloadResumable(
      uri,
      FileSystem.documentDirectory + "sample.pdf",
      {}
    );
    const downloaded = await downloadFile.downloadAsync();

    try {
      if (downloaded?.uri) await Sharing.shareAsync(downloaded?.uri);
    } catch (error) {
      toast(JSON.stringify(error));
    }
  };

  return (
    <>
      <MainHeader title={t("view_files")} />

      <View
        style={{
          flex: 1,
          backgroundColor: isDark ? baseColors.black : baseColors.baseBg,
        }}
      >
        <WhiteContainer style={{ height: "100%", width: "100%" }}>
          <WebView
            source={{ uri: viewerUrl }}
            // Make sure the WebView itself doesn’t reuse cache/session
            cacheEnabled={false}
            cacheMode="LOAD_NO_CACHE" // Android
            incognito // separate cookie/cache store
            domStorageEnabled
            javaScriptEnabled
            thirdPartyCookiesEnabled
            sharedCookiesEnabled
            setSupportMultipleWindows={false} // avoid blank target=_blank
            startInLoadingState
            // Force a *new* WebView instance when URL changes (prevents stale paint)
            key={viewerUrl}
          />
        </WhiteContainer>
      </View>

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
        <MainButton title={t("to_next")} size="large" onPress={handleShare} />
      </View>
    </>
  );
};

export default Page;
