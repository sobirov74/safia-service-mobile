import toast from "@/utils/toast";
import { ReactNode } from "react";
import {
  ActionSheetIOS,
  Alert,
  Linking,
  Platform,
  Pressable,
  StyleProp,
  ViewStyle,
} from "react-native";

interface MapLauncherButtonProps {
  latitude: number;
  longitude: number;
  label?: string;
  fallback?: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const OpenMapBtn: React.FC<MapLauncherButtonProps> = ({
  latitude,
  longitude,
  label = "Pinned Location",
  fallback,
  children,
  style,
}) => {
  const hasValidCoords =
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude);

  const enc = (s: string) => encodeURIComponent(s);

  // Universal web fallback
  const buildWebFallback = () =>
    fallback ||
    `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  // Apple Maps (maps: works in-app on iOS; https is a safe universal link)
  const appleUrl = `maps://?q=${latitude},${longitude}&ll=${latitude},${longitude}`;

  // iOS 3rd-party app URL builders (extend as needed)
  const iosCandidates: {
    name: string;
    scheme: string; // for canOpenURL + Info.plist
    buildUrl: () => string;
  }[] = [
    {
      name: "Google Maps",
      scheme: "comgooglemaps://",
      buildUrl: () => {
        const labelPart = label ? `(${enc(label)})` : "";
        return `comgooglemaps://?q=${latitude},${longitude}${labelPart}&center=${latitude},${longitude}&zoom=16`;
      },
    },
    {
      name: "Waze",
      scheme: "waze://",
      buildUrl: () => `waze://?ll=${latitude},${longitude}&navigate=yes`,
    },
    // Add more as desired (and whitelist their schemes in Info.plist):
    // {
    //   name: "Citymapper",
    //   scheme: "citymapper://",
    //   buildUrl: () => `citymapper://directions?endcoord=${latitude},${longitude}&endname=${enc(label)}`,
    // },
    {
      name: "Yandex Maps",
      scheme: "yandexmaps://",
      buildUrl: () =>
        `yandexmaps://maps/?pt=${longitude},${latitude}&z=16&l=map`,
    },
  ];

  const openInMaps = async () => {
    if (!hasValidCoords) {
      toast("No latitude/longitude");
      return;
    }

    if (Platform.OS === "ios") {
      try {
        // Probe which iOS apps are available
        const checks = await Promise.all(
          iosCandidates.map(async (c) => ({
            name: c.name,
            available: await Linking.canOpenURL(c.scheme),
            buildUrl: c.buildUrl,
          }))
        );

        // Always include Apple Maps (no probe needed)
        const availableOptions = [
          { name: "Apple Maps", buildUrl: () => appleUrl },
          ...checks
            .filter((c) => c.available)
            .map((c) => ({ name: c.name, buildUrl: c.buildUrl })),
          { name: "Web (Browser)", buildUrl: buildWebFallback },
        ];

        // If Google Maps isn't installed, user will still see any other installed apps (e.g., Waze).
        const optionTitles = availableOptions.map((o) => o.name);
        optionTitles.push("Cancel");
        const CANCEL_INDEX = optionTitles.length - 1;

        ActionSheetIOS.showActionSheetWithOptions(
          { options: optionTitles, cancelButtonIndex: CANCEL_INDEX },
          async (buttonIndex) => {
            if (buttonIndex === CANCEL_INDEX) return;
            const chosen = availableOptions[buttonIndex];
            try {
              await Linking.openURL(chosen.buildUrl());
            } catch {
              Alert.alert("Error", `Could not open ${chosen.name}.`);
            }
          }
        );
      } catch {
        // As a last resort, try Apple Maps then web
        try {
          await Linking.openURL(appleUrl);
        } catch {
          try {
            await Linking.openURL(buildWebFallback());
          } catch {
            Alert.alert("Error", "Could not open any map option.");
          }
        }
      }
    } else {
      // ANDROID: unchanged; let OS chooser handle it
      const encodedLabel = label ? `(${enc(label)})` : "";
      const geoUrl = `geo:${latitude},${longitude}?q=${latitude},${longitude}${encodedLabel}`;
      try {
        await Linking.openURL(geoUrl);
      } catch {
        try {
          await Linking.openURL(buildWebFallback());
        } catch {
          Alert.alert(
            "No Map App Found",
            "Could not launch any map application, and no web fallback is available."
          );
        }
      }
    }
  };

  return (
    <Pressable onPress={openInMaps} style={style}>
      {children}
    </Pressable>
  );
};
