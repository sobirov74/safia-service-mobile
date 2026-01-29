import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { ReactNode } from "react";
import { ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  children: ReactNode;
  style?: ViewStyle[] | ViewStyle;
}

const SafeArea = ({ children, style }: Props) => {
  const scheme = useColorScheme() ?? "light";
  const bgColor = Colors[scheme].background;
  return (
    <SafeAreaView style={[{ flex: 1, backgroundColor: bgColor }, style]}>
      {children}
    </SafeAreaView>
  );
};

export default SafeArea;
