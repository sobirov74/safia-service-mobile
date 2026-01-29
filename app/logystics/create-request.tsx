import { getBranches } from "@/api/branches";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CallingIcon from "@/assets/icons/calling.svg";
import FlagIcon from "@/assets/icons/flag.svg";
import LocationIcon from "@/assets/icons/location-marker.svg";
import SearchIcon from "@/assets/icons/search.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { MainImagePicker } from "@/components/ImagePicker";
import MainInput from "@/components/MainInput";
import MyBottomSheet from "@/components/MyBottomSheet";
import { RadioButton } from "@/components/RadioButton";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import useAuthStore from "@/store/auth";
import { BranchesRes } from "@/types/branch";
import { branchCategory } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

export enum CurrentAddress {
  point = "point",
  destination = "destination",
}

type CoordTypes = {
  address_name: string;
  url: string;
};

type ParamsType = {
  [CurrentAddress.destination]: string;
  [CurrentAddress.point]: string;
  category_id: string;
  category_name: string;
};

const Page = () => {
  const { t } = useTranslation();
  const { destination, point, category_id, category_name } =
    useLocalSearchParams<ParamsType>();
  const commentRef = useRef<any>(null);
  const commentVal = useRef("");
  const phoneRef = useRef<any>(null);
  const phoneVal = useRef("");
  const sheetRef = useRef<BottomSheetModal>(null);
  const router = useRouter();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const [addressPoint, setAddressPoint] = useState<CoordTypes>();
  const [addressDestination, setAddressDestination] = useState<CoordTypes>();
  const [uploaded_files, setUploadedFiles] = useState<string[]>([]);
  const isBranchSelect = category_id === branchCategory;
  const isDark = colorScheme === "dark";
  const [searchBranch, setSearchBranch] = useDebounce("");

  const [selectedBranch, setSelectedBranch] = useState<BranchesRes>();

  const { data: branches } = getBranches({
    enabled: isBranchSelect,
    ...(!!searchBranch && { name: searchBranch }),
    status: 1,
  });

  const handlePresentModalPress = useCallback((current: CurrentAddress) => {
    if (current === CurrentAddress.point) {
      if (isBranchSelect) {
        sheetRef.current?.present();
      } else
        router.push({
          pathname: "/logystics/map-screen",
          params: {
            current,
            category_id,
          },
        });
    } else
      router.push({
        pathname: "/logystics/map-screen",
        params: {
          current,
          category_id,
        },
      });
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleRequest = () => {
    if (isBranchSelect && !selectedBranch?.name) sheetRef.current?.present();
    else if (!isBranchSelect && !addressPoint)
      handlePresentModalPress(CurrentAddress.point);
    else if (!addressDestination)
      handlePresentModalPress(CurrentAddress.destination);
    else if (!commentVal.current) commentRef.current?.focus();
    else if (!phoneVal.current) phoneRef.current?.focus();
    else
      router.push({
        pathname: "/logystics/preview",
        params: {
          category_id,
          category_name,
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          description: commentVal.current,
          extra_phone: phoneVal.current,
          from_location_url: addressPoint?.url,
          to_location_url: addressDestination?.url,
          from_location: isBranchSelect
            ? selectedBranch?.name
            : addressPoint?.address_name,
          to_location: addressDestination?.address_name,
          files: JSON.stringify(uploaded_files),
        },
      });
  };

  const handleSelectBranch = (item: BranchesRes) => {
    sheetRef.current?.close();
    setSelectedBranch(item);
  };

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("comment_logystics")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current]);

  const renderPhone = useMemo(() => {
    return (
      <MainInput
        maxLength={12}
        keyboardType="numeric"
        inputMode="numeric"
        label={t("input_phone_for_call")}
        placeholder={t("input")}
        forwardedRef={phoneRef}
        onChangeText={(e) => (phoneVal.current = e)}
      />
    );
  }, [phoneVal.current]);

  const renderBranchSearch = useMemo(() => {
    return (
      <WhiteContainer>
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
            placeholder={t("search_category")}
          />
        </View>
      </WhiteContainer>
    );
  }, [setSearchBranch, isDark, t]);

  const renderFrom = useMemo(() => {
    return (
      <Pressable
        onPress={() => handlePresentModalPress(CurrentAddress.point)}
        style={{
          backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
          ...styles.categorySelect,
        }}
      >
        <Typography
          style={{ width: "85%" }}
          type={!addressPoint ? "secondary" : "base"}
        >
          {selectedBranch?.name ||
            addressPoint?.address_name ||
            t("show_address_point")}
        </Typography>
        {!isBranchSelect ? (
          <View
            style={[
              styles.addressIcon,
              blockShadow,
              {
                backgroundColor: isDark ? baseColors.black : baseColors.white,
              },
            ]}
          >
            <LocationIcon
              color={!isDark ? baseColors.black : baseColors.white}
            />
          </View>
        ) : (
          <ArrowIcon color={baseColors.primary} />
        )}
      </Pressable>
    );
  }, [selectedBranch, addressPoint, isBranchSelect, isDark, t]);

  const renderTo = useMemo(() => {
    return (
      <Pressable
        onPress={() => handlePresentModalPress(CurrentAddress.destination)}
        style={{
          backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
          ...styles.categorySelect,
        }}
      >
        <Typography
          style={{ width: "85%" }}
          type={!addressDestination ? "secondary" : "base"}
        >
          {addressDestination?.address_name || t("show_address_destination")}
        </Typography>
        <View
          style={[
            styles.addressIcon,
            blockShadow,
            {
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            },
          ]}
        >
          <FlagIcon color={!isDark ? baseColors.black : baseColors.white} />
        </View>
      </Pressable>
    );
  }, [isDark, t, addressDestination]);

  useEffect(() => {
    if (destination)
      setAddressDestination(JSON.parse(destination) as CoordTypes);
    if (point) setAddressPoint(JSON.parse(point) as CoordTypes);
  }, [destination, point]);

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
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      {/* <Loading visible={branchLoading} /> */}

      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
            {t("from_where")}
          </Typography>
          {renderFrom}

          <Typography
            weight={Weight.bold}
            style={{ marginBottom: 4, marginTop: 16 }}
          >
            {t("to_where")}
          </Typography>
          {renderTo}
        </View>

        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderComment}
        </View>

        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderPhone}
        </View>

        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <MainImagePicker onChange={(e) => setUploadedFiles(e)} />
        </View>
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

      <MyBottomSheet sheetRef={sheetRef} snapPoints={["70%", "70%"]}>
        <BottomSheetHeader
          label={t("change_branch")}
          onClose={handleCloseModal}
        />

        {renderBranchSearch}

        <FlatList
          data={branches?.items}
          style={{
            backgroundColor: isDark ? baseColors.black : baseColors.white,
            paddingHorizontal: 16,
          }}
          renderItem={({ item: branch }) => (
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
              selected={selectedBranch?.id === branch.id}
              onPress={() => handleSelectBranch(branch)}
            />
          )}
        />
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
  addressIcon: {
    borderRadius: 16,
    height: 40,
    width: 40,

    alignItems: "center",
    justifyContent: "center",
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
