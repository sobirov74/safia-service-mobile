import { baseColors } from "@/constants/Colors";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import Typography from "./Typography";

export interface RadioButtonProps {
  /** Unique value of this radio button */
  value: string;
  /** Whether this option is selected */
  selected: boolean;
  /** Called when the user presses this option */
  onPress: (value: string) => void;
  /** Optional label displayed next to the radio circle */
  label?: string;
  /** Diameter of the radio circle */
  size?: number;
  /** Color of the circle and inner dot */
  color?: string;
  backgroundColor?: string;
  /** Disable interaction */
  disabled?: boolean;
  /** Style override for the container */
  style?: StyleProp<ViewStyle>;
  /** Style override for the label text */
  labelStyle?: StyleProp<TextStyle>;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  value,
  selected,
  onPress,
  label,
  size = 24,
  color = baseColors.primary,
  disabled = false,
  style,
  labelStyle,
  backgroundColor = "#EFEEEA",
}) => {
  const innerSize = size * 0.5;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        style,
        pressed && !disabled && styles.pressed,
      ]}
      onPress={() => !disabled && onPress(value)}
      disabled={disabled}
    >
      <View
        style={[
          styles.outerCircle,
          {
            width: size,
            height: size,
            borderColor: "transparent",
            backgroundColor,
            borderRadius: size / 2,
          },
        ]}
      >
        {selected && (
          <View
            style={[
              styles.innerCircle,
              {
                width: innerSize,
                height: innerSize,
                borderRadius: innerSize / 2,
                backgroundColor: color,
              },
            ]}
          />
        )}
      </View>
      {!!label && (
        <Typography
          numberOfLines={1}
          style={[styles.label, disabled && { color: "#999" }, labelStyle]}
        >
          {label}
        </Typography>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  pressed: {
    opacity: 0.6,
  },
  outerCircle: {
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {},
  label: {
    marginLeft: 8,
    fontSize: 16,
    maxWidth: "90%",
  },
});
