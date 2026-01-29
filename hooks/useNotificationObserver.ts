import { useUrlStore } from "@/store/notification-url";
import { MainNotificationType } from "@/types/notifications";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";

export function useNotificationObserver() {
  const { setUrl } = useUrlStore();
  useEffect(() => {
    function redirect(notification: Notifications.Notification) {
      const data = notification.request.content.data as
        | MainNotificationType["data"]
        | undefined;
      if (!data) return;

      const department_code = data?.department_code;
      const request_id = data?.request_id;
      const user_type = data?.user_type;

      if (typeof department_code !== "string" || typeof request_id !== "string")
        return;

      const pathname: any =
        user_type === "client"
          ? `${department_code}/my-requests/[id]`
          : "/show-master-request";

      requestAnimationFrame(() => {
        if (Platform.OS === "ios") {
          setUrl({ pathname, params: { id: request_id } });
        }
        if (Platform.OS === "android")
          router.navigate({
            pathname,
            params: { id: request_id },
          });
      });
    }

    const response = Notifications.getLastNotificationResponse();
    if (response?.notification) {
      redirect(response.notification);
    }

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        redirect(response.notification);
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);
}
// import { useUrlStore } from "@/store/notification-url";
// import { MainNotificationType } from "@/types/notifications";
// import toast from "@/utils/toast";
// import * as Notifications from "expo-notifications";
// import { router } from "expo-router";
// import { useEffect, useRef } from "react";
// import { Platform } from "react-native";

// export function useNotificationObserver() {
//   const pendingNotification = useRef<Notifications.Notification | null>(null);
//   const routerReady = useRef(false);
//   const { setUrl } = useUrlStore();

//   useEffect(() => {
//     toast("Notification observer mounted");

//     function redirect(notification: Notifications.Notification) {
//       const data = notification.request.content.data as
//         | MainNotificationType["data"]
//         | undefined;

//       if (!data) return;

//       const { department_code, request_id, user_type } = data;
//       toast(`toast - ${data.department_code}`);
//       if (typeof department_code !== "string" || typeof request_id !== "string")
//         return;

//       const pathname: any =
//         user_type === "client"
//           ? `${department_code}/my-requests/[id]`
//           : "/show-master-request";

//       toast(`pathname - ${pathname}`);
//       if (Platform.OS === "ios") setUrl(pathname);
//       else
//         router.navigate({
//           pathname,
//           params: { id: request_id },
//         });
//     }

//     // Poll until router is ready (iOS needs this)
//     const waitForRouter = setInterval(() => {
//       try {
//         if (router.canGoBack() !== undefined) {
//           routerReady.current = true;
//           clearInterval(waitForRouter);

//           // If we received notification before router was ready
//           if (pendingNotification.current) {
//             redirect(pendingNotification.current);
//             pendingNotification.current = null;
//           }
//         }
//       } catch (e) {
//         // Router not ready yet
//       }
//     }, 500);

//     // Cold start
//     Notifications.getLastNotificationResponseAsync().then((response) => {
//       if (response?.notification) {
//         pendingNotification.current = response.notification;
//       }
//     });

//     // Background / foreground
//     const subscription = Notifications.addNotificationResponseReceivedListener(
//       (response) => {
//         if (!routerReady.current) {
//           pendingNotification.current = response.notification;
//         } else {
//           redirect(response.notification);
//         }
//       }
//     );

//     return () => {
//       clearInterval(waitForRouter);
//       subscription.remove();
//     };
//   }, []);
// }
