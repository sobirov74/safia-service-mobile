import CloseIcon from "@/assets/icons/close.svg";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";

import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";
import Typography, { Weight } from "./Typography";

type Props = {
  onClose?: () => void;
  label?: string;
};

const BottomSheetHeader = ({ label, onClose }: Props) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { t } = useTranslation();
  return (
    <View
      style={{
        ...whiteBlock,
        flexDirection: "row",
        backgroundColor: isDark ? baseColors.black800 : baseColors.white,
      }}
    >
      <Typography style={{ fontSize: 20 }} weight={Weight.bold}>
        {label}
      </Typography>

      <Pressable
        style={{
          backgroundColor: isDark ? baseColors.black600 : baseColors.white,
          height: 30,
          width: 30,

          justifyContent: "center",
          alignItems: "center",
          borderRadius: 10,
          ...blockShadow,
        }}
        onPress={onClose}
      >
        <CloseIcon color={baseColors.primary} />
      </Pressable>
    </View>
  );
};

export default BottomSheetHeader;
