import { getMe, userMutation } from "@/api/me";
import ChatIcon from "@/assets/icons/chat-single.svg";
import HomeActiveIcons from "@/assets/icons/home-active.svg";
import HomeIcon from "@/assets/icons/home.svg";
import ProfileIcon from "@/assets/icons/profile.svg";
import TasksActiveIcon from "@/assets/icons/schedule-active.svg";
import TasksIcon from "@/assets/icons/schedule.svg";
import SettingsActiveIcon from "@/assets/icons/settings-active.svg";
import SettingsIcon from "@/assets/icons/settings.svg";
import Loading from "@/components/Loader";
import FloatingChatButton from "@/components/ui/FloatingChatButton";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import useAuthStore from "@/store/auth";
import { useUrlStore } from "@/store/notification-url";
import usePermissionStore from "@/store/permisison";
import { registerForPushNotificationsAsync } from "@/utils/expo-notifications";
import { Permissions } from "@/utils/permissions";
import queryClient from "@/utils/query-client";
import { getMessaging, onMessage } from "@react-native-firebase/messaging";
import * as Haptics from "expo-haptics";
import * as Notifications from "expo-notifications";
import { Tabs, useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Platform, Pressable, StyleSheet } from "react-native";

export default function TabLayout() {
  const router = useRouter();
  const { t } = useTranslation();
  const colorScheme = useColorScheme() ?? "light";
  const tint = Colors[colorScheme].primary;
  const textColor = Colors[colorScheme].text;
  const bgColor = Colors[colorScheme].background; // assuming you have a bg in your theme
  const { isLoading, data } = getMe({});
  const { mutate } = userMutation();
  const { token } = useAuthStore();
  const { permissionHandler, permissions } = usePermissionStore();
  const isMaster = !!data?.master?.length;
  const { selectBranch } = useAuthStore();
  const {
    clearRoute,
    notificationUrl,
    params: notificationParams,
  } = useUrlStore();
  console.log("first");
  const initialRouteName = useMemo(() => {
    if (token && !data?.master?.length) return "index";
    if (token && !!data?.master?.length) return "home-masters";
  }, [token, data?.master]);

  const tabPress = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

  useEffect(() => {
    const messaging = getMessaging();
    const unsubscribe = onMessage(messaging, async (remoteMessage) => {
      // Show notification using Expo Notifications
      await Notifications.scheduleNotificationAsync({
        content: {
          title: remoteMessage.notification?.title || "New Notification",
          body: remoteMessage.notification?.body || "",
          data: {
            ...remoteMessage.data,
            collapseKey: remoteMessage.collapseKey,
          },
        },
        trigger: null,
      });
    });

    if (token && data?.id)
      registerForPushNotificationsAsync().then((device_token) => {
        if (device_token) {
          mutate({
            username: data.username,
            device_token,
            id: data.id,
            platform: Platform.OS,
          });
        }
      });

    if (Platform.OS === "android") {
      Notifications.getNotificationChannelsAsync().then(() => {});
    }
    return unsubscribe;
  }, [token, data]);

  useEffect(() => {
    if (!token) {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      router.replace("/login");
    }
  }, [token]);

  useEffect(() => {
    if (!!data?.role?.access?.length)
      permissionHandler(
        data?.role?.access.map((item) => item.permission?.link!),
      );
    if (!!data?.role?.country_role?.length)
      selectBranch({
        country_ids: data?.role?.country_role?.map((item) => item.country?.id),
      } as any);
  }, [data?.role?.access, data?.role?.country_role]);

  useEffect(() => {
    if ((!!notificationUrl || !!notificationParams) && Platform.OS === "ios") {
      router.navigate({
        pathname: notificationUrl as any,
        params: notificationParams as any,
      });
      clearRoute();
    }
  }, [notificationUrl, notificationParams]);

  if (isLoading || (!!data?.role?.access?.length && !permissions?.size))
    return <Loading visible />;

  return (
    <>
      {permissions?.has(Permissions.ai_chat) && (
        <FloatingChatButton onPress={() => router.push("/ai-chat")} />
      )}
      <Tabs
        initialRouteName={initialRouteName}
        screenOptions={{
          lazy: true, // true - because it has slow down the app and make duplicate of services
          headerShown: false,
          freezeOnBlur: false,

          tabBarButton: ({ ref, ...props }) => (
            <Pressable
              {...props}
              android_ripple={null} // disables ripple
            />
          ),
          headerPressColor: "transparent",
          tabBarActiveTintColor: textColor,
          tabBarInactiveTintColor: baseColors.lightTextGray,
          tabBarStyle: {
            height: 65, // ↑ make the bar taller
            backgroundColor: bgColor, // solid bg on both platforms
            borderColor: "#fff",
            paddingBottom: 20,
            ...styles.shadow,
          },
          tabBarItemStyle: {
            width: 45, // make each “pill” smaller
            height: 55,
            marginHorizontal: isMaster ? 25 : 15,
            marginVertical: 9,
            gap: 4,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 16, // pill shape
            paddingBottom: 8,
          },
          tabBarIconStyle: {
            width: 24, // force icon container smaller
            height: 24,
            marginBottom: 8,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            ...(isMaster && { href: null }),
            title: t("main"),
            tabBarIcon: ({ focused }) => {
              const Icon = focused ? HomeActiveIcons : HomeIcon;
              return <Icon width={24} height={24} style={{ marginTop: 10 }} />;
            },
          }}
          listeners={{ tabPress }}
        />
        <Tabs.Screen
          name="home-masters"
          options={{
            ...(!isMaster && { href: null }),
            title: t("main"),
            tabBarIcon: ({ focused }) => {
              const Icon = focused ? HomeActiveIcons : HomeIcon;
              // ignore the default `size` and use your own:
              return <Icon width={24} height={24} style={{ marginTop: 10 }} />;
            },
          }}
          listeners={{ tabPress }}
        />

        <Tabs.Screen
          name="services"
          options={{
            ...(isMaster && { href: null }),
            title: t("services"),
            tabBarIcon: ({ focused }) => {
              const Icon = focused ? SettingsActiveIcon : SettingsIcon;
              return <Icon width={24} height={24} style={{ marginTop: 10 }} />;
            },
          }}
          listeners={{ tabPress }}
        />
        <Tabs.Screen
          name="chats"
          options={{
            ...(isMaster && { href: null }),
            // href: isMaster ? null : "/(tabs)/chats/all",
            title: t("chat"),
            tabBarIcon: ({ focused }) => {
              return (
                <ChatIcon
                  width={24}
                  height={24}
                  style={{ marginTop: 10 }}
                  color={focused ? tint : baseColors.lightTextGray}
                />
              );
            },
          }}
          listeners={{ tabPress }}
        />
        <Tabs.Screen
          name="all-requests"
          options={{
            ...(!isMaster && { href: null }),
            title: t("tasks"),
            tabBarIcon: ({ focused }) => {
              const Icon = focused ? TasksActiveIcon : TasksIcon;
              return <Icon width={24} height={24} style={{ marginTop: 10 }} />;
            },
          }}
          listeners={{ tabPress }}
        />
        <Tabs.Screen
          name="profile"
          listeners={{ tabPress }}
          options={{
            title: t("profile"),
            // tabBarButton: () => null,
            tabBarIcon: ({ focused }) => (
              <ProfileIcon
                width={24}
                height={24}
                style={{ marginTop: 10 }}
                color={focused ? tint : baseColors.lightTextGray}
                fill={focused ? tint : "transparent"}
              />
            ),
          }}
        />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5, // Android
  },
});
