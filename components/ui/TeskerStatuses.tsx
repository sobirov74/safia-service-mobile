import { StyleSheet, useColorScheme, View } from "react-native";

import DangerIcon from "@/assets/icons/cross-danger.svg";
import WarnRedIcon from "@/assets/icons/danger-info.svg";
import WarnIcon from "@/assets/icons/info-warn.svg";
import SuccessIcon from "@/assets/icons/tick-success.svg";
import { Colors } from "@/constants/Colors";
import { useTranslation } from "react-i18next";
import Typography from "../Typography";

const TeskerStatuses = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();

  return (
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: "row" }}>
        <SuccessIcon />
        <Typography> - {t("passed")}</Typography>
      </View>
      <View style={{ flexDirection: "row" }}>
        <DangerIcon color={Colors[colorScheme || "light"].danger} />
        <Typography> - {t("expired")}</Typography>
      </View>
      <View style={{ flexDirection: "row" }}>
        <WarnIcon />
        <Typography> - {t("missed")}</Typography>
      </View>
      <View style={{ flexDirection: "row" }}>
        <WarnRedIcon />
        <Typography> - {t("warning")}</Typography>
      </View>
    </View>
  );
};

export default TeskerStatuses;

const styles = StyleSheet.create({});
