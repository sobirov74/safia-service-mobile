import EyeSlashIcon from "@/assets/icons/eye-slash.svg";
import EyeIcon from "@/assets/icons/eye.svg";
import { baseColors } from "@/constants/Colors";
import { useEffect, useState } from "react";
import {
  Animated,
  StyleProp,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
  ViewStyle,
} from "react-native";
import { TextInputProps } from "react-native/Libraries/Components/TextInput/TextInput";
import { TextStyle } from "react-native/Libraries/StyleSheet/StyleSheetTypes";
import Typography, { Weight } from "./Typography";

export interface CustomInputProps extends TextInputProps {
  label?: string;
  placeholder?: string;
  value?: string | undefined;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  error?: string;
  multiline?: boolean;
  numberOfLines?: number;
  style?: StyleProp<TextStyle> | undefined;
  forwardedRef?: any;
  wrapperStyle?: ViewStyle;
}

const MainInput: React.FC<CustomInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  error,
  multiline,
  numberOfLines,
  style,
  forwardedRef,
  wrapperStyle,
  ...others
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(!secureTextEntry);

  const PasswordIcon = isFocused ? EyeSlashIcon : EyeIcon;

  // Animated value for border color
  const borderAnim = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    Animated.timing(borderAnim, {
      toValue: isFocused ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused]);

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#CCC", "#007AFF"],
  });

  return (
    <View style={[styles.wrapper, wrapperStyle]}>
      {label && (
        <Typography weight={Weight.bold} style={styles.label}>
          {label}
        </Typography>
      )}

      <Animated.View
        style={[
          styles.inputContainer,
          {
            borderColor,
            backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
          },
        ]}
      >
        <TextInput
          style={[
            {
              ...styles.input,
              color: !isDark ? baseColors.black600 : baseColors.baseBg,
            },
            style,
          ]}
          ref={forwardedRef}
          placeholder={placeholder}
          placeholderTextColor="#666"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical="top"
          {...others}
        />

        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            style={styles.iconWrapper}
          >
            <PasswordIcon color={baseColors.primary} />
          </TouchableOpacity>
        )}
      </Animated.View>

      {!!error && <Typography style={styles.errorText}>{error}</Typography>}
    </View>
  );
};

export default MainInput;

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 12,
  },
  label: {
    marginBottom: 4,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    paddingHorizontal: 12,
    backgroundColor: baseColors.baseBg,
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: "#000",
    fontFamily: "Circe-Regular",
  },
  iconWrapper: {
    marginLeft: 8,
  },
  errorText: {
    marginTop: 4,
    color: "#D00",
    fontSize: 12,
  },
});
