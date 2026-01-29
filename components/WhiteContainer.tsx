import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { ReactNode } from "react";
import { StyleProp, StyleSheet, View } from "react-native";
import { ViewStyle } from "react-native/Libraries/StyleSheet/StyleSheetTypes";

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle> | undefined;
};

const WhiteContainer = ({ children, style }: Props) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return (
    <View
      style={[
        { backgroundColor: isDark ? baseColors.black800 : baseColors.white },
        styles.container,
        style,
      ]}
    >
      {children}
    </View>
  );
};

export default WhiteContainer;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: 12,
    // height: "100%",
    paddingBottom: 16,
    paddingTop: 12,
    width: "100%",
  },
});
