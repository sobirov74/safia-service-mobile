// components/MainButton.tsx
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import * as Haptics from "expo-haptics";
import { useCallback } from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import Typography from "./Typography";

// Define supported variants and sizes
export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "small" | "medium" | "large";

export interface MainButtonProps
  extends Omit<PressableProps, "style" | "onPress"> {
  /** Text or custom component to show inside the button */
  title: string | React.ReactNode;
  /** Visual style variant */
  variant?: ButtonVariant;
  /** Button size */
  size?: ButtonSize;
  /** Optional icon to render */
  icon?: React.ReactElement;
  /** Position of the icon relative to the title */
  iconPosition?: "left" | "right";
  /** Show a loading indicator */
  loading?: boolean;
  /** Disable interaction */
  disabled?: boolean;
  /** Press handler */
  onPress: () => void;
  /** Additional style for the button container */
  style?: StyleProp<ViewStyle>;
  /** Additional style for the title text */
  textStyle?: StyleProp<TextStyle>;
}

// Base colors for variants

// Padding for each size
const sizeStyles: Record<ButtonSize, ViewStyle> = {
  small: { paddingVertical: 6, paddingHorizontal: 12 },
  medium: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 16 },
  large: { paddingVertical: 14, paddingHorizontal: 20, borderRadius: 16 },
};
const textSizeStyles: Record<ButtonSize, TextStyle> = {
  small: { fontSize: 14 },
  medium: { fontSize: 16 },
  large: { fontSize: 18 },
};

// MainButton component
export const MainButton: React.FC<MainButtonProps> = ({
  title,
  variant = "primary",
  size = "medium",
  icon,
  iconPosition = "left",
  loading = false,
  disabled = false,
  onPress,
  style,
  textStyle,
  ...rest
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const variantStyles: Record<ButtonVariant, ViewStyle> = {
    primary: { backgroundColor: baseColors.primary },
    secondary: {
      backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
      borderWidth: 1,
      borderColor: "transparent",
    },
    tertiary: {
      backgroundColor: isDark ? baseColors.black800 : baseColors.white,
    },
  };

  const textVariantStyles: Record<ButtonVariant, TextStyle> = {
    primary: { color: baseColors.white },
    secondary: { color: !isDark ? baseColors.black800 : baseColors.white },
    tertiary: { color: !isDark ? baseColors.black800 : baseColors.white },
  };
  // Combined press handler with haptic feedback
  const handlePress = useCallback(() => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  }, [disabled, loading, onPress]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.container,
        variantStyles[variant],
        sizeStyles[size],
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      android_ripple={null}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textVariantStyles[variant].color as string} />
      ) : (
        <View style={styles.content}>
          {icon && iconPosition === "left" && (
            <View style={styles.iconWrapper}>{icon}</View>
          )}
          {typeof title === "string" ? (
            <Typography
              style={[
                styles.text,
                textVariantStyles[variant],
                textSizeStyles[size],
                textStyle,
              ]}
            >
              {title}
            </Typography>
          ) : (
            title
          )}
          {icon && iconPosition === "right" && (
            <View style={styles.iconWrapper}>{icon}</View>
          )}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  text: {
    fontWeight: "400",
  },
  iconWrapper: {
    marginHorizontal: 6,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.5,
  },
});
