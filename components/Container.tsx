import { baseColors } from "@/constants/Colors";

import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleProp,
  StyleSheet,
  useColorScheme,
  View,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type PageContainerProps = {
  header?: React.ReactNode;
  hasFlatlist?: boolean;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function PageContainer({
  header,
  hasFlatlist,
  children,
  style,
  contentContainerStyle,
}: PageContainerProps) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === "dark";
  const bg = isDark ? baseColors.black : baseColors.baseBg;

  if (hasFlatlist) {
    return (
      <SafeAreaView
        style={[
          styles.safeArea,
          {
            backgroundColor: bg,
          },
        ]}
      >
        {header}
        <View style={[styles.flatList, style]}>{children}</View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={[{ backgroundColor: bg }, styles.scroll, style]}
        contentContainerStyle={[
          contentContainerStyle,
          {
            paddingBottom:
              Platform.OS === "android" ? insets.bottom + 20 : insets.bottom,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {header}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, position: "relative" },
  scroll: { flex: 1 },
  flatList: { flex: 1 },
  flex: { flex: 1 },
});
