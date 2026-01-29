import SafiaLogo from "@/assets/icons/safia-logo.svg";
import { baseColors } from "@/constants/Colors";
import { useTranslation } from "react-i18next";
import { StyleSheet, useColorScheme, View } from "react-native";
import Typography, { Weight } from "./Typography";

type Props = {
  label?: string;
};

const EmptyList = ({ label }: Props) => {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const msg = label || t("empty_list");
  return (
    <View style={styles.container}>
      <SafiaLogo
        color={isDark ? baseColors.white : baseColors.black}
        style={{ marginTop: -50 }}
      />
      <Typography style={{ marginTop: 12 }} weight={Weight.bold}>
        {msg}
      </Typography>
    </View>
  );
};

export default EmptyList;

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});
