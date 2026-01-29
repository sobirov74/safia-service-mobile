import { getBranches } from "@/api/branches";
import { getConcernCategories } from "@/api/concerns";
import ArrowIcon from "@/assets/icons/arrow.svg";
import SearchIcon from "@/assets/icons/search.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { MainImagePicker } from "@/components/ImagePicker";
import Loading from "@/components/Loader";
import MainInput from "@/components/MainInput";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import useAuthStore from "@/store/auth";
import { BranchesRes } from "@/types/branch";
import { ConcernCategoryRes } from "@/types/concerns";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

enum ModalType {
  closed,
  branch,
  category,
}

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const isSimpleUser = branch?.name?.toLowerCase() === "safia";

  const commentRef = useRef<any>(null);
  const commentsVal = useRef<string>("");
  const phoneRef = useRef<any>(null);
  const phoneVal = useRef<string>("");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [category, setCategory] = useState<ConcernCategoryRes>();
  const [searchCateg, $searchCateg] = useDebounce("");
  const [searchBranch, $searchBranch] = useDebounce("");
  const [selectedModal, setSelectedModal] = useState<ModalType>(
    ModalType.closed
  );
  const [selectedBranch, setSelectedBranch] = useState<BranchesRes>();
  const { data: branches, isLoading: branchLoading } = getBranches({
    ...(!!searchBranch && { name: searchBranch }),
    status: 1,
  });
  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback((modal: ModalType) => {
    setSelectedModal(modal);
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const {
    data: categories,
    isLoading,
    error,
  } = getConcernCategories({
    ...(!!searchCateg && { name: searchCateg }),
  });

  const handleCategory = (item: ConcernCategoryRes) => {
    sheetRef.current?.close();
    setCategory(item);
  };

  const handleBranch = (item: BranchesRes) => {
    sheetRef.current?.close();
    setSelectedBranch(item);
  };

  const handleRequest = () => {
    if (!category?.id) {
      setSelectedModal(ModalType.category);
      sheetRef.current?.present();
    } else if (isSimpleUser && !selectedBranch?.id) {
      setSelectedModal(ModalType.branch);
      sheetRef.current?.present();
    } else if (!commentsVal.current) commentRef.current?.focus();
    else if (!phoneVal.current) phoneRef.current?.focus();
    else
      router.push({
        pathname: "/concerns/preview",
        params: {
          category_id: category?.id!,
          category_name: category?.name!,
          branch_id: selectedBranch?.id || branch?.id!,
          branch_name: selectedBranch?.name || branch?.name!,

          contry_id: !!selectedBranch?.country_id
            ? selectedBranch?.country_id
            : branch?.country_id,
          extra_phone: phoneVal.current,
          description: commentsVal.current,
          files: JSON.stringify(uploadedFiles),
        },
      });
  };

  const renderCategs = useMemo(() => {
    return (
      <FlatList
        data={categories}
        keyExtractor={(e) => e.id}
        style={{ height: "50%" }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleCategory(item)}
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
    );
  }, [categories]);

  const renderBranches = useMemo(() => {
    return (
      <FlatList
        data={branches?.items}
        keyExtractor={(e) => e.id}
        style={{ height: "50%" }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleBranch(item)}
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
    );
  }, [branches]);

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("comment_not_important")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        onChangeText={(t) => (commentsVal.current = t)}
        style={{ height: 120, paddingVertical: 12 }}
      />
    );
  }, [commentsVal.current]);

  const renderPhone = useMemo(() => {
    return (
      <MainInput
        maxLength={12}
        keyboardType="numeric"
        inputMode="numeric"
        label={t("input_phone_for_call")}
        placeholder={t("input")}
        forwardedRef={phoneRef}
        onChangeText={(t) => (phoneVal.current = t)}
      />
    );
  }, [phoneVal.current]);

  const renderBottomSheetContent = useMemo(() => {
    return (
      <>
        {selectedModal === ModalType.branch && (
          <>
            <BottomSheetHeader
              label={t("select_branch")}
              onClose={handleCloseModal}
            />

            <View
              style={{
                ...whiteBlock,
                height: "90%",
                backgroundColor: isDark
                  ? baseColors.black800
                  : baseColors.white,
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

                    // transform: [{ translateY: 50 }],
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
                  onChangeText={(e) => $searchBranch(e)}
                  placeholderTextColor={baseColors.lightTextGray}
                  placeholder={t("search_branches")}
                />
              </View>

              {renderBranches}
            </View>
          </>
        )}
        {selectedModal === ModalType.category && (
          <>
            <BottomSheetHeader
              label={t("select_category")}
              onClose={handleCloseModal}
            />

            <View
              style={{
                ...whiteBlock,
                height: "90%",
                backgroundColor: isDark
                  ? baseColors.black800
                  : baseColors.white,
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

                    // transform: [{ translateY: 50 }],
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
                  onChangeText={(e) => $searchCateg(e)}
                  placeholderTextColor={baseColors.lightTextGray}
                  placeholder={t("search_category")}
                />
              </View>

              {renderCategs}
            </View>
          </>
        )}
      </>
    );
  }, [renderCategs, searchCateg, isDark, t, selectedModal, renderBranches]);

  return (
    <>
      <MainHeader title={t("create_order")} />

      <Loading visible={isLoading || branchLoading} />
      <PageContainer>
        {isSimpleUser && (
          <View
            style={{
              padding: 16,
              borderRadius: 20,
              marginTop: 12,
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            }}
          >
            <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
              {t("select_branchh")}
            </Typography>
            <Pressable
              onPress={() => handlePresentModalPress(ModalType.branch)}
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                ...styles.categorySelect,
              }}
            >
              <Typography type={!selectedBranch?.id ? "secondary" : "base"}>
                {selectedBranch?.name || t("select_branch")}
              </Typography>
              <ArrowIcon color={baseColors.primary} />
            </Pressable>
          </View>
        )}
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
            {t("select_category_problem")}
          </Typography>
          <Pressable
            onPress={() => handlePresentModalPress(ModalType.category)}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              ...styles.categorySelect,
            }}
          >
            <Typography type={!category?.id ? "secondary" : "base"}>
              {category?.name || t("select_category")}
            </Typography>
            <ArrowIcon color={baseColors.primary} />
          </Pressable>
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

      <MyBottomSheet sheetRef={sheetRef} snapPoints={["70%", "70%"]} hasScroll>
        {renderBottomSheetContent}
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
