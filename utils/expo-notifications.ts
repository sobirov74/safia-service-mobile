import { getApp } from "@react-native-firebase/app";
import {
  getMessaging,
  getToken,
  setBackgroundMessageHandler,
} from "@react-native-firebase/messaging";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import toast from "./toast";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});
const app = getApp();
const messaging = getMessaging(app);

export async function registerForPushNotificationsAsync() {
  let token;
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("myNotificationChannel", {
      name: "A channel is needed for the permissions prompt to appear",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      toast("Failed to get push token for push notification!");
      return;
    }
    // Learn more about projectId:
    // https://docs.expo.dev/push-notifications/push-notifications-setup/#configure-projectid
    // EAS projectId is used here.
    try {
      const projectId =
        Constants?.expoConfig?.extra?.eas?.projectId ??
        Constants?.easConfig?.projectId;

      setBackgroundMessageHandler(messaging, async (remoteMessage) => {
        console.log("Message handled in the background:", remoteMessage);
      });
      if (!projectId) {
        throw new Error("Project ID not found");
      }
      // token = (await Notifications.getDevicePushTokenAsync()).data;
      token = await getToken(messaging);
    } catch (e) {
      token = `${e}`;
    }
  } else {
    toast("Must use physical device for Push Notifications");
  }

  return token;
}
