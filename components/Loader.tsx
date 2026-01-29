import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  StyleSheet,
  View,
} from "react-native";
import Typography from "./Typography";

interface LoadingProps {
  visible?: boolean;
  message?: string;
  overlayColor?: string; // background overlay color
  spinnerColor?: string; // spinner color
}

const { width, height } = Dimensions.get("window");

const Loading: React.FC<LoadingProps> = ({
  visible = true,
  message,
  spinnerColor = "#007AFF",
}) => {
  const { t } = useTranslation();
  const opacity = useRef(new Animated.Value(0)).current;
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [visible, opacity]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.overlay,
        {
          backgroundColor: !isDark ? baseColors.white : baseColors.black,
          // opacity,
        },
      ]}
    >
      <View
        style={[
          styles.container,
          { backgroundColor: isDark ? baseColors.black600 : baseColors.white },
        ]}
      >
        <ActivityIndicator size="large" color={spinnerColor} />
        <Typography style={styles.message}>
          {message || t("please_wait")}
        </Typography>
      </View>
    </Animated.View>
  );
};

export default Loading;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    inset: 0,
    width,
    height,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  container: {
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  message: {
    marginTop: 12,
    fontSize: 16,
    textAlign: "center",
  },
});
