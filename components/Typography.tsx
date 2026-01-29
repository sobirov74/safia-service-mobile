import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { ReactNode } from "react";
import { StyleProp, Text, TextStyle } from "react-native";

export enum Weight {
  thin,
  normal,
  medium,
  semobold,
  bold,
}

type Props = {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
  type?: "base" | "secondary";
  numberOfLines?: number;
  ellipsizeMode?: "head" | "middle" | "tail" | "clip" | undefined;
  weight?: Weight;
};

const Typography = ({
  style,
  children,
  type = "base",
  ellipsizeMode,
  numberOfLines,
  weight = Weight.normal,
}: Props) => {
  const colorScheme = useColorScheme();

  return (
    <Text
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}
      style={[
        {
          fontSize: 16,
          color:
            type === "secondary"
              ? Colors[colorScheme || "light"].textGray
              : Colors[colorScheme || "light"].text,
        },
        weight === Weight.normal && {
          fontFamily: "Circe-Regular",
          fontWeight: 400,
        },
        weight === Weight.bold && {
          fontFamily: "Circe-Bold",
          fontWeight: 700,
        },
        weight === Weight.thin && {
          fontFamily: "Circe-Light",
          fontWeight: 300,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default Typography;
