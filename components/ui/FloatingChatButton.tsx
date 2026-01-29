import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Dimensions, StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MainButton } from "../Button";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const lightShadow = {
  shadowColor: "#000",
  shadowOpacity: 0.3,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 3 },
  elevation: 6,
};

const darkShadow = {
  shadowColor: "#fff",
  shadowOpacity: 0.25,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 10,
};

const BUTTON_SIZE = 60;
const MARGIN = 16;

interface Props {
  onPress: () => void;
}
export default function FloatingChatButton({ onPress }: Props) {
  const insets = useSafeAreaInsets();

  const translateX = useSharedValue(SCREEN_WIDTH - BUTTON_SIZE - MARGIN);
  const translateY = useSharedValue(SCREEN_HEIGHT - 220);

  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateX.value = startX.value + event.translationX;
      translateY.value = startY.value + event.translationY;
    })
    .onEnd(() => {
      // ✅ Safe area bounds
      const minX = MARGIN + insets.left;
      const maxX = SCREEN_WIDTH - BUTTON_SIZE - MARGIN - insets.right;

      const minY = MARGIN + insets.top;
      const maxY = SCREEN_HEIGHT - BUTTON_SIZE - MARGIN - (insets.bottom + 30);

      // 🔒 Clamp Y inside safe area
      translateY.value = withSpring(
        Math.min(Math.max(translateY.value, minY), maxY),
      );

      // 🧲 Snap to nearest horizontal edge (safe area)
      const middle = SCREEN_WIDTH / 2;

      const snapX = translateX.value < middle ? minX : maxX;

      translateX.value = withSpring(snapX);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <MainButton
          style={[
            styles.button,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
            isDark ? darkShadow : lightShadow,
          ]}
          onPress={onPress}
          title={
            <Ionicons
              name="chatbubble-ellipses"
              size={28}
              color={baseColors.primary}
            />
          }
        />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    zIndex: 1000,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.15)",
  },
});
