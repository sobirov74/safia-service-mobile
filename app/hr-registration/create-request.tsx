import { getBranches } from "@/api/branches";
import { getDepartment } from "@/api/departments";
import { getHrPositions } from "@/api/hr-registration";
import { getMe } from "@/api/me";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CallingIcon from "@/assets/icons/calling.svg";
import SearchIcon from "@/assets/icons/search.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MainInput from "@/components/MainInput";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import { BranchesRes } from "@/types/branch";
import { HrPositionsRes } from "@/types/hr-registration";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

const Page = () => {
  const { t } = useTranslation();
  const nameRef = useRef<any>(null);
  const { data: me } = getMe({});
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [position_name, $position_name] = useDebounce("");
  const [user_name, $user_name] = useState("");
  const [position, $position] = useState<HrPositionsRes>();
  const [branch, $branch] = useState<BranchesRes>();
  const [searchBranch, setSearchBranch] = useDebounce("");

  const { data: branches, isLoading: branchLoading } = getBranches({
    ...(!!searchBranch && { name: searchBranch }),
    status: 1,
  });

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isLoading: deptLoading } = getDepartment({ id, enabled: !!id });

  const { data: positions, isLoading: positionLoading } = getHrPositions({
    is_active: 1,
    ...(!!position_name && { name: position_name }),
  });

  const positionSheetRef = useRef<BottomSheetModal>(null);
  const branchSheetRef = useRef<BottomSheetModal>(null);

  const handlePositionModalPress = useCallback(() => {
    positionSheetRef.current?.present();
  }, []);

  const handleBranchModalPress = useCallback(() => {
    branchSheetRef.current?.present();
  }, []);

  const handleClosePositionModal = useCallback(() => {
    positionSheetRef.current?.close();
  }, []);

  const handleClosebranchModal = useCallback(() => {
    branchSheetRef.current?.close();
  }, []);

  const handlePositions = (item: HrPositionsRes) => {
    positionSheetRef.current?.close();
    $position(item);
  };

  const handleBranch = (item: BranchesRes) => {
    branchSheetRef.current?.close();
    $branch(item);
  };

  const handleRequest = () => {
    if (!user_name) nameRef.current?.focus();
    else if (!position?.id) positionSheetRef.current?.present();
    else if (!branch?.id) branchSheetRef.current?.present();
    else
      router.push({
        pathname: "/hr-registration/create-request-select-time",
        params: {
          client_name: user_name,
          position_id: position?.id!,
          branch_id: branch?.id!,
          branch_name: branch?.name!,
        },
      });
  };

  const renderBranch = useMemo(() => {
    return (
      <View
        style={{
          padding: 16,
          borderRadius: 20,
          marginTop: 12,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
        }}
      >
        <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
          {t("internship_branch")}
        </Typography>
        <Pressable
          onPress={handleBranchModalPress}
          style={{
            backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            ...styles.categorySelect,
          }}
        >
          <Typography type={!branch?.id ? "secondary" : "base"}>
            {branch?.name || t("select")}
          </Typography>
          <ArrowIcon color={baseColors.primary} />
        </Pressable>
      </View>
    );
  }, [branch, isDark, t]);

  const renderPosition = useMemo(() => {
    return (
      <View
        style={{
          padding: 16,
          borderRadius: 20,
          marginTop: 12,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
        }}
      >
        <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
          {t("select_user_position")}
        </Typography>
        <Pressable
          onPress={handlePositionModalPress}
          style={{
            backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            ...styles.categorySelect,
          }}
        >
          <Typography type={!position?.id ? "secondary" : "base"}>
            {position?.name || t("select")}
          </Typography>
          <ArrowIcon color={baseColors.primary} />
        </Pressable>
      </View>
    );
  }, [position, isDark, t]);

  const renderBranchSearch = useMemo(() => {
    return (
      <View
        style={{
          position: "relative",
          alignItems: "center",
          flexDirection: "row",
          height: 50,
          width: "100%",
        }}
      >
        <SearchIcon
          style={{
            position: "absolute",
            zIndex: 4,
            left: 12,
          }}
          color={baseColors.primary}
        />
        <TextInput
          style={{
            ...styles.input,
            backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            color: !isDark ? baseColors.black600 : baseColors.baseBg,
          }}
          onChangeText={(e) => setSearchBranch(e)}
          placeholderTextColor={baseColors.lightTextGray}
          placeholder={t("search_branches")}
        />
      </View>
    );
  }, [setSearchBranch, isDark, t]);

  const renderName = useMemo(() => {
    return (
      <MainInput
        label={t("input_name")}
        placeholder={t("input")}
        forwardedRef={nameRef}
        value={user_name}
        onChangeText={(e) => $user_name(e)}
      />
    );
  }, [user_name]);

  if (deptLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
            onPress={() =>
              Linking.openURL(`tel:${data?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`),
              )
            }
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <Loading visible={positionLoading} />
      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderName}
        </View>
        {renderPosition}

        {renderBranch}
      </PageContainer>
      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          ...blockShadow,
        }}
      >
        <MainButton size="large" title={t("to_next")} onPress={handleRequest} />
      </View>

      {/* Select Position */}

      <MyBottomSheet sheetRef={positionSheetRef}>
        <BottomSheetHeader
          label={t("select")}
          onClose={handleClosePositionModal}
        />

        <View
          style={{
            ...whiteBlock,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            minHeight: "60%",
          }}
        >
          <View
            style={{
              position: "relative",
              alignItems: "center",
              flexDirection: "row",
              height: 50,
              width: "100%",
            }}
          >
            <SearchIcon
              style={{
                position: "absolute",
                zIndex: 4,
                left: 12,
              }}
              color={baseColors.primary}
            />
            <TextInput
              style={{
                ...styles.input,
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                color: !isDark ? baseColors.black600 : baseColors.baseBg,
              }}
              onChangeText={(e) => $position_name(e)}
              placeholderTextColor={baseColors.lightTextGray}
              placeholder={t("search_position")}
            />
          </View>

          <FlatList
            showsVerticalScrollIndicator={false}
            data={positions}
            style={{ marginBottom: 100 }}
            keyExtractor={(e) => e.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handlePositions(item)}
                style={{
                  borderBottomColor: !isDark
                    ? baseColors.baseBg
                    : baseColors.black600,
                  ...styles.categoryItem,
                }}
              >
                <Typography>{item.name}</Typography>
                <ArrowIcon color={baseColors.primary} />
              </Pressable>
            )}
          />
        </View>
      </MyBottomSheet>

      <MyBottomSheet sheetRef={branchSheetRef}>
        <BottomSheetHeader
          label={t("select_branch")}
          onClose={handleClosebranchModal}
        />

        <View
          style={{
            ...whiteBlock,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderBranchSearch}
          <FlatList
            showsVerticalScrollIndicator={false}
            data={branches?.items}
            style={{ marginBottom: 100 }}
            keyExtractor={(e) => e.id}
            renderItem={({ item: branch }) => (
              <Pressable
                onPress={() => handleBranch(branch)}
                style={{
                  borderBottomColor: !isDark
                    ? baseColors.baseBg
                    : baseColors.black600,
                  ...styles.categoryItem,
                }}
              >
                <Typography>{branch.name}</Typography>
                <ArrowIcon color={baseColors.primary} />
              </Pressable>
            )}
          />
        </View>
      </MyBottomSheet>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  middleBlock: {
    padding: 8,
    borderRadius: 16,

    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
  input: {
    position: "absolute",
    inset: 0,
    zIndex: 3,
    paddingVertical: 8,
    paddingLeft: 48,
    paddingRight: 12,
    borderRadius: 20,
    width: "100%",
  },
  categoryItem: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    width: "100%",
    borderBottomWidth: 1,
  },
  categorySelect: {
    paddingHorizontal: 16,
    paddingVertical: 12,

    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    borderRadius: 20,
  },
});
