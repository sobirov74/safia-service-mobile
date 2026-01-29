import MainHeader from "@/components/Header";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import WebView from "react-native-webview";
import { CurrentAddress } from "../logystics/create-request";

type AddressTypeWeb = {
  name: string;
  district: string;
  coords: [number, number];
};

type WebViewRes = {
  address: AddressTypeWeb;
  address_name: string;
};

const MapScreen = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const webviewRef = useRef(null);
  const params = useLocalSearchParams<{
    current: string;
    category_id: string;
  }>();

  const handleMessage = (event: any) => {
    const dataFromWeb = JSON.parse(event.nativeEvent.data) as WebViewRes;

    const lat = dataFromWeb?.address?.coords?.at(1);
    const lng = dataFromWeb?.address?.coords?.at(0);
    const mapUrl = `https://maps.yandex.ru/?ll=${lng},${lat}&z=15&pt=${lng},${lat}&l=map`;

    router.navigate({
      pathname: "/logystics/create-request",
      params: {
        [params.current]: JSON.stringify({
          address_name: dataFromWeb.address_name,
          url: mapUrl,
        }),
        ...params,
      },
    });
  };

  return (
    <>
      <MainHeader
        title={
          params.current === CurrentAddress.destination
            ? t("to_where")
            : t("from_where")
        }
      />

      <WebView
        style={{ zIndex: 1000 }}
        containerStyle={{ zIndex: 1000 }}
        ref={webviewRef}
        source={{
          uri: "https://admin.service.safiabakery.uz/tg/collector/ymaps",
        }}
        javaScriptEnabled
        domStorageEnabled
        scalesPageToFit={false} // Important for gesture zooming
        startInLoadingState
        originWhitelist={["*"]}
        overScrollMode="never"
        androidHardwareAccelerationDisabled={false}
        allowsInlineMediaPlayback
        useWebKit
        nestedScrollEnabled={true}
        // 🟡 Extra zoom-related config
        injectedJavaScript={`
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'viewport');
        meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
        document.getElementsByTagName('head')[0].appendChild(meta);
        true;
      `}
        onMessage={handleMessage}
      />
    </>
  );
};

export default MapScreen;
