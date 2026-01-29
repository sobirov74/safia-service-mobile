export default {
  expo: {
    name: "Safia Service",
    slug: "service-mobile",
    icon: "./assets/images/safia-logo.png",
    version: process.env.EXPO_PUBLIC_APP_VERSION,
    jsEngine: "hermes",
    orientation: "portrait",
    scheme: "servicemobile",
    newArchEnabled: true,
    userInterfaceStyle: "automatic",
    extra: {
      eas: {
        projectId: "a285ebb4-96c7-4d3b-94bc-e2cad775eff2",
      },
    },
    notification: {
      icon: "./assets/images/safia-logo-small.png",
    },
    plugins: [
      "expo-dev-client",
      "@react-native-firebase/app",
      [
        "expo-maps",
        {
          requestLocationPermission: true,
          locationPermission: "Allow $(PRODUCT_NAME) to use your location",
          ios: { useAppleMaps: true },
        },
      ],
      [
        "expo-notifications",
        {
          icon: "./assets/images/safia-logo-small.png",
          enableBackgroundRemoteNotifications: true,
        },
      ],
      [
        "expo-splash-screen",
        {
          image: "./assets/images/safia-logo.png",
          imageWidth: 150,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
          dark: {
            image: "./assets/images/safia-logo.png",
            backgroundColor: "#000000",
          },
        },
      ],
      [
        "expo-build-properties",
        {
          ios: {
            useFrameworks: "static",
            flipper: false,
          },
          android: {
            flipper: false,
            compileSdkVersion: 35,
            targetSdkVersion: 35,
            minSdkVersion: 24,
          },
        },
      ],
      [
        "expo-document-picker",
        {
          iCloudContainerEnvironment: "Production",
        },
      ],
      [
        "@react-native-firebase/messaging",
        {
          messagingAutoRegisterEnabled: true,
        },
      ],
      "expo-video",
    ],
    android: {
      package: "com.nurmuhammad.servicemobile",
      edgeToEdgeEnabled: true,
      icon: "./assets/images/safia-logo.png",
      permissions: [
        "CAMERA",
        "ACCESS_FINE_LOCATION",
        "RECORD_AUDIO",
        "READ_EXTERNAL_STORAGE",
      ],
      googleServicesFile: "./google-services.json",
      versionCode: process.env.EXPO_PUBLIC_APP_VERSION_CODE,
      config: {
        googleMaps: {
          apiKey: "AIzaSyBWenTB5P36G2a6cMg77BnusIifPw89WjE",
        },
      },
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.nurmuhammad.servicemobile",
      googleServicesFile: "./GoogleService-Info.plist",
      icon: "./assets/images/safia-logo.png",
      usesAppleSignIn: false,
      buildNumber: process.env.IOS_BUILD_NUMBER,
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
        LSApplicationQueriesSchemes: ["comgooglemaps", "waze", "yandexmaps"],
        NSCameraUsageDescription:
          "Этому приложению необходим доступ к вашей камере для съемки фото и видео.",
      },
    },

    experiments: {
      typedRoutes: true,
    },
  },
};
