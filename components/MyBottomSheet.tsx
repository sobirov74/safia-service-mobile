// components/MyBottomSheet.tsx
import { baseColors } from "@/constants/Colors";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { ReactNode, RefObject, useCallback } from "react";
import { StyleSheet, useColorScheme } from "react-native";

type Props = {
  children: ReactNode;
  sheetRef: RefObject<BottomSheetModal | null>;
  snapPoints?: [string, string];
  hasScroll?: boolean;
};

export default function MyBottomSheet({
  children,
  sheetRef,
  snapPoints = ["70%", "70%"],
  hasScroll = false,
}: Props) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        pressBehavior="close"
        opacity={0.7}
        // you can also override the default backgroundColor here
        style={styles.backdrop}
      />
    ),
    []
  );

  const Wrapper = hasScroll ? BottomSheetScrollView : BottomSheetView;

  return (
    <BottomSheetModal
      snapPoints={snapPoints}
      enablePanDownToClose
      ref={sheetRef}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={{
        backgroundColor: baseColors.textGray,
        width: "15%",
      }}
      backgroundStyle={{
        backgroundColor: isDark ? baseColors.black : baseColors.white,
      }}
    >
      <Wrapper
        style={{
          ...styles.contentContainer,
          backgroundColor: isDark ? baseColors.black : baseColors.baseBg,
          height: "100%",
        }}
      >
        {children}
      </Wrapper>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sheetBackground: { backgroundColor: "#fff", borderRadius: 16 },
  handleIndicator: { backgroundColor: "#ccc", width: 40 },
  content: { flex: 1, alignItems: "center", padding: 20 },
  title: { fontSize: 18, marginBottom: 10 },
  backdrop: {
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  contentContainer: {
    flex: 1,
    padding: 0,
    borderRadius: 20,
  },
});
