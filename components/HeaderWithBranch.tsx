import { getMe } from "@/api/me";
import ArrowIcon from "@/assets/icons/arrow.svg";
import LocationMarker from "@/assets/icons/location-marker.svg";
import NotificationIcon from "@/assets/icons/notification.svg";
import { baseColors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { BranchesRes } from "@/types/branch";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { router } from "expo-router";
import { ReactNode, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import BottomSheetHeader from "./BottomSheetHeader";
import EmptyList from "./EmptyList";
import Loading from "./Loader";
import MyBottomSheet from "./MyBottomSheet";
import { RadioButton } from "./RadioButton";
import Typography from "./Typography";

interface Props {
  children?: ReactNode;
}

const HeaderWithBranch = ({ children }: Props) => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { branch: currentBranch, selectBranch } = useAuthStore();
  const { data: me, isLoading } = getMe({});

  const sheetRef = useRef<BottomSheetModal>(null);

  const handleSelectBranch = (item: BranchesRes) => {
    selectBranch(item);
    sheetRef.current?.close();
  };

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  useEffect(() => {
    if (!!me?.branches?.length) {
      if (!currentBranch?.id) sheetRef.current?.present();
      if (
        !!currentBranch?.id &&
        !me?.branches?.find((item) => item.branch?.id === currentBranch?.id)
      )
        sheetRef.current?.present();
    }
  }, [me?.branches, currentBranch?.id]);

  return (
    <View
      style={{
        padding: 10,
        justifyContent: "space-between",
        flexDirection: "row",
        backgroundColor: isDark ? baseColors.black800 : baseColors.white,
      }}
    >
      <Loading visible={isLoading} />
      <Pressable
        onPress={handlePresentModalPress}
        style={{
          ...styles.branchBlock,
          backgroundColor: isDark ? baseColors.black600 : baseColors.white,
        }}
      >
        <LocationMarker color={baseColors.primary} />

        <Typography>{currentBranch?.name || t("select_branch")}</Typography>

        <ArrowIcon color={baseColors.primary} style={{ marginLeft: 8 }} />
      </Pressable>
      <View style={styles.children}>
        <Pressable
          onPress={() => router.push("/notifications")}
          style={[
            styles.branchBlock,
            {
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
            },
          ]}
        >
          <NotificationIcon
            color={isDark ? baseColors.primary : baseColors.black}
          />
        </Pressable>
        {children}
      </View>
      <MyBottomSheet sheetRef={sheetRef} snapPoints={["70%", "70%"]}>
        <BottomSheetHeader
          label={t("change_branch")}
          onClose={handleCloseModal}
        />

        {!!me?.branches.length ? (
          <FlatList
            data={me?.branches}
            style={{
              backgroundColor: isDark ? baseColors.black : baseColors.white,
              paddingHorizontal: 16,
            }}
            renderItem={({ item: { branch } }) => (
              <RadioButton
                style={{
                  flex: 1,
                  flexDirection: "row-reverse",
                  justifyContent: "space-between",
                  width: "100%",
                  paddingVertical: 12,

                  borderBottomColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                  borderBottomWidth: 1,
                }}
                label={branch.name}
                value={branch.id}
                selected={currentBranch?.id === branch.id}
                onPress={() => handleSelectBranch(branch)}
              />
            )}
          />
        ) : (
          <EmptyList />
        )}
      </MyBottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  children: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "space-between",
  },
  branchBlock: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
    padding: 5,
    gap: 5,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
});

export default HeaderWithBranch;
