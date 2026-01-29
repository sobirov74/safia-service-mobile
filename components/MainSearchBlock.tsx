import SearchIcon from "@/assets/icons/search.svg";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
} from "react-native";

interface Props {
  value?: string;
  loading?: boolean;
  onChangeText?: (t: string) => void;
  style?: StyleProp<ViewStyle>;
  placeholder?: string;
  onFocus?: () => void;
}

const MainSearchBlock = ({
  onChangeText,
  value,
  style,
  placeholder,
  onFocus,
  loading,
}: Props) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return (
    <View style={[style, styles.block]}>
      {!loading ? (
        <SearchIcon style={styles.icon} color={baseColors.primary} />
      ) : (
        <ActivityIndicator
          size="large"
          style={styles.icon}
          color={baseColors.primary}
        />
      )}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={onFocus}
        style={[
          styles.input,
          {
            backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            color: !isDark ? baseColors.black600 : baseColors.baseBg,
          },
        ]}
        placeholderTextColor={baseColors.lightTextGray}
        placeholder={placeholder}
      />
    </View>
  );
};

export default MainSearchBlock;

export const styles = StyleSheet.create({
  input: {
    position: "absolute",
    inset: 0,
    zIndex: 3,
    paddingVertical: 8,
    paddingLeft: 48,
    paddingRight: 12,
    borderRadius: 20,
  },
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 8,
    alignItems: "center",
  },
  icon: {
    position: "absolute",
    zIndex: 4,
    left: 12,
  },
  block: {
    position: "relative",
    alignItems: "center",
    flexDirection: "row",
    height: 42,
  },
});
