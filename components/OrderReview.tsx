import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { RefObject, useCallback, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, useColorScheme, View } from "react-native";
import BottomSheetHeader from "./BottomSheetHeader";
import { MainButton } from "./Button";
import MainTextArea from "./MainTextArea";
import MyBottomSheet from "./MyBottomSheet";
import RateComponent from "./Rate";
import WhiteContainer from "./WhiteContainer";

type SubmitTypes = {
  rate: number;
  comment?: string;
};

interface Props {
  onSubmit: (t: SubmitTypes) => void;
  loading?: boolean;
  sheetRef: RefObject<BottomSheetModal | null>;
}

const OrderReview = ({ loading, onSubmit, sheetRef }: Props) => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const commentRef = useRef<any>(null);
  const commentVal = useRef("");
  const rateVal = useRef("");
  const isDark = colorScheme === "dark";

  const handleRate = () => {
    if (!!rateVal.current)
      onSubmit({ comment: commentVal.current, rate: Number(rateVal.current) });
  };

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const renderComment = useMemo(() => {
    return (
      <MainTextArea
        label={t("comments")}
        placeholder={t("input")}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current]);

  return (
    <MyBottomSheet sheetRef={sheetRef} snapPoints={["90%", "90%"]}>
      <BottomSheetHeader label={t("leave_rate")} onClose={handleCloseModal} />

      <WhiteContainer>
        <RateComponent
          max={5}
          onRate={(e) => (rateVal.current = e.toString())}
        />

        {renderComment}
      </WhiteContainer>

      <View
        style={[
          styles.bottomBtn,
          blockShadow,
          {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <MainButton
          loading={loading}
          size="large"
          title={t("to_send")}
          onPress={handleRate}
        />
      </View>
    </MyBottomSheet>
  );
};

export default OrderReview;

const styles = StyleSheet.create({
  bottomBtn: {
    padding: 16,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
});
