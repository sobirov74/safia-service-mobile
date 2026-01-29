import Typography, { Weight } from "@/components/Typography";
import { FC } from "react";
import { StyleSheet, TextStyle } from "react-native";
import Hyperlink from "react-native-hyperlink";

type Props = {
  text: string;
  numberOfLines?: number;
  style?: TextStyle;
};

const HugeText: FC<Props> = ({ text, numberOfLines, style }) => {
  return (
    <Hyperlink
      //   onPress={(url, text) => alert(url + ", " + text)}
      linkDefault
      linkStyle={{ color: "#2980b9", fontSize: 20 }}
    >
      <Typography
        numberOfLines={numberOfLines}
        weight={Weight.normal}
        style={style}
      >
        {text}
        {/* {parts.map((part, index) => {
        if (!part) return null;

        const isUrl = URL_REGEX.test(part);
        URL_REGEX.lastIndex = 0; // reset regex state (important)

        if (isUrl) {
          return (
            <Pressable key={index} onPress={() => openUrl(part)}>
              <Text style={styles.link}>{part}</Text>
            </Pressable>
          );
        } else return <Text key={index}>{part}</Text>;
      })} */}
      </Typography>
    </Hyperlink>
  );
};

export default HugeText;

const styles = StyleSheet.create({
  link: {
    color: "#3b82f6",
    textDecorationLine: "underline",
  },
});
