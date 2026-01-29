import "@/i18n/index";
import { ThemeProvider } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";

import SafeArea from "@/components/SafeArea";
import { useLangStore } from "@/store/lang";
import { useThemeStore } from "@/store/theme";
import queryClient from "@/utils/query-client";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { QueryClientProvider } from "@tanstack/react-query";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Platform } from "react-native";

import UpdateWarnModal from "@/components/ui/UpdateWarnModal";
import { useNotificationObserver } from "@/hooks/useNotificationObserver";
import { AutocompleteDropdownContextProvider } from "react-native-autocomplete-dropdown";
import { enableScreens } from "react-native-screens";

enableScreens();

const FONT_MAP = {
  "Circe-Bold": require("../assets/fonts/CRC65.otf"),
  "Circe-SemiBold": require("../assets/fonts/CRC55.otf"),
  "Circe-Regular": require("../assets/fonts/CRC35.otf"),
  "Circe-Light": require("../assets/fonts/CRC25.otf"),
};

export const unstable_settings = {
  // this must match the segment name, not the full path
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const { lang: systemLang } = useLangStore();
  const { i18n } = useTranslation();
  const [loaded] = useFonts(FONT_MAP);
  const { theme } = useThemeStore();

  useNotificationObserver();

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
      i18n.changeLanguage(systemLang);
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <ThemeProvider value={theme}>
          <QueryClientProvider client={queryClient}>
            <BottomSheetModalProvider>
              <SafeArea>
                <AutocompleteDropdownContextProvider>
                  <UpdateWarnModal />
                  <Stack
                    screenOptions={{
                      animation: Platform.OS === "android" ? "none" : "default",
                      headerShown: false,
                    }}
                  >
                    <Stack.Screen
                      name="(tabs)"
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen name="+not-found" />
                    <Stack.Screen
                      name="my-requests/index"
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="success/index"
                      options={{ gestureEnabled: false }}
                    />
                    <Stack.Screen
                      name="hr-registration/success"
                      options={{ gestureEnabled: false }}
                    />
                  </Stack>
                  <StatusBar style="auto" />
                </AutocompleteDropdownContextProvider>
              </SafeArea>
            </BottomSheetModalProvider>
          </QueryClientProvider>
        </ThemeProvider>
      </GestureHandlerRootView>
    </>
  );
}
