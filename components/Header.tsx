import ArrowIcon from "@/assets/icons/arrow.svg";
import { baseColors } from "@/constants/Colors";
import { Stack, useRouter } from "expo-router";
import { ReactNode } from "react";
import { StyleSheet, useColorScheme, View } from "react-native";
import { MainButton } from "./Button";
import Typography, { Weight } from "./Typography";

interface Props {
  leftChild?: ReactNode;
  title?: string;
  rightChild?: ReactNode;
  hasBackBtn?: boolean;
}

const MainHeader = ({
  leftChild,
  title,
  rightChild,
  hasBackBtn = true,
}: Props) => {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === "dark";

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View
        style={[
          styles.container,
          {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        {!hasBackBtn && leftChild && leftChild}
        {hasBackBtn && !leftChild && (
          <MainButton
            style={styles.backBtn}
            onPress={() => router.back()}
            title={
              <ArrowIcon color={baseColors.primary} width={20} height={20} />
            }
          />
        )}
        {title && (
          <Typography weight={Weight.bold} style={styles.title}>
            {title}
          </Typography>
        )}
        {rightChild ? rightChild : <View style={{ height: 40 }} />}
      </View>
    </>
  );
};

export default MainHeader;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    zIndex: 10,
  },
  title: {
    textAlign: "center",
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: -1,
  },
  backBtn: {
    transform: [{ rotate: "180deg" }],
    width: 60,
    paddingVertical: 12,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    backgroundColor: "transparent",
    paddingRight: 10,
  },
});
