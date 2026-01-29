import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import MainInput from "./MainInput";

interface Props {
  label?: string;
  placeholder?: string;
  forwardedRef?: any;
  onChangeText?: (e: string) => void;
  style?: TextStyle;
  btnStyle?: ViewStyle;
  defaultValue?: string;
  autoFocus?: boolean;
}

const MainTextArea = ({ btnStyle, style, ...others }: Props) => {
  const { t } = useTranslation();
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    if (Platform.OS === "ios") {
      const showSub = Keyboard.addListener("keyboardDidShow", () =>
        setKeyboardVisible(true)
      );
      const hideSub = Keyboard.addListener("keyboardDidHide", () =>
        setKeyboardVisible(false)
      );

      return () => {
        showSub.remove();
        hideSub.remove();
      };
    }
  }, []);

  return (
    <>
      <MainInput
        multiline
        numberOfLines={4}
        style={[{ height: 120, paddingVertical: 12 }, style]}
        {...others}
      />
      {isKeyboardVisible && Platform.OS === "ios" && (
        <TouchableOpacity
          style={[styles.hideButton, btnStyle]}
          onPress={Keyboard.dismiss}
        >
          <Text style={styles.hideText}>{t("hide_keyboard")}</Text>
        </TouchableOpacity>
      )}
    </>
  );
};

export default MainTextArea;

const styles = StyleSheet.create({
  hideButton: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    elevation: 2,
  },
  hideText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
