import { getDepartment } from "@/api/departments";
import { getOcmCategories } from "@/api/ocm";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CallingIcon from "@/assets/icons/calling.svg";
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
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import useAuthStore from "@/store/auth";
import { BasePaginateRes } from "@/types/base";
import { OcmCategoryRes } from "@/types/ocm";
import queryClient from "@/utils/query-client";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

const Page = () => {
  const { t } = useTranslation();
  const commentRef = useRef<any>(null);
  const commentVal = useRef("");
  const phoneRef = useRef<any>(null);
  const phoneVal = useRef("");
  const router = useRouter();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [category, setCategory] = useState<OcmCategoryRes[]>([]);
  const [selectedCateg, setSelectedCateg] = useState<string>();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isLoading: deptLoading } = getDepartment({ id, enabled: !!id });
  const [searchCateg, $searchCateg] = useDebounce("");

  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(
    (idx?: number) => {
      if (!!idx?.toString()) {
        setCategory((prev) => prev.slice(0, idx));
        setSelectedCateg(category[idx]?.id && category[idx]?.parent_id);
      }
      sheetRef.current?.present();
    },
    [setSelectedCateg],
  );

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const { data: categories, isLoading } = getOcmCategories({
    is_active: true,
    ...(!!searchCateg && { name: searchCateg }),
    ...(!!category.length && { parent_id: category?.at(-1)?.id }),
  });

  const renderCache = useMemo(() => {
    return queryClient.getQueryData([
      "ocm-categories",
      selectedCateg,
    ]) as BasePaginateRes<OcmCategoryRes>;
  }, [selectedCateg, categories]);

  const handleCategory = useCallback(
    (item: OcmCategoryRes) => {
      sheetRef.current?.close();
      setCategory((prev) => [...prev, item]);
    },
    [category],
  );

  const handleRequest = () => {
    if (!category?.at(-1)?.id) sheetRef.current?.present();
    else if (!phoneVal.current) phoneRef.current?.focus();
    else
      router.push({
        pathname: "/ocm/preview",
        params: {
          category_id: category?.at(-1)?.id!,
          category_name: category?.at(-1)?.name!,
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          description: commentVal.current,
          extra_phone: phoneVal.current,
          files: JSON.stringify(uploadedFiles),
        },
      });
  };

  const renderCategory = useMemo(() => {
    return [
      ...Array(category.length + (!category?.at(-1)?.is_child ? 1 : 0)),
    ].map((_, idx) => (
      <WhiteContainer key={idx}>
        <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
          {t("select_category")}
        </Typography>
        <Pressable
          onPress={() => handlePresentModalPress(idx)}
          style={{
            backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            ...styles.categorySelect,
          }}
        >
          <Typography type={!category[idx]?.id ? "secondary" : "base"}>
            {category[idx]?.name || t("select_category")}
          </Typography>
          <ArrowIcon color={baseColors.primary} />
        </Pressable>
      </WhiteContainer>
    ));
  }, [category, isDark]);
  const categs =
    selectedCateg !== undefined ? renderCache?.items : categories?.items;

  const renderCategs = useMemo(() => {
    return (
      <FlatList
        data={categs}
        keyExtractor={(e) => e.id}
        showsVerticalScrollIndicator={false}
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
  }, [categories, handleCategory, renderCache, selectedCateg, isDark]);

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("comments")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current, isDark]);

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
  }, [phoneVal.current, isDark]);

  if (deptLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            onPress={() =>
              Linking.openURL(`tel:${data?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`),
              )
            }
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

      <Loading visible={isLoading} />

      <PageContainer>
        {renderCategory}

        <WhiteContainer>{renderPhone}</WhiteContainer>

        <WhiteContainer>{renderComment}</WhiteContainer>

        <WhiteContainer>
          <MainImagePicker onChange={(e) => setUploadedFiles(e)} />
        </WhiteContainer>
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
          label={t("select_category")}
          onClose={handleCloseModal}
        />

        <View
          style={{
            ...whiteBlock,
            height: "90%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <View style={styles.search}>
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
              placeholderTextColor={baseColors.lightTextGray}
              placeholder={t("search_category")}
              onChangeText={(e) => $searchCateg(e)}
            />
          </View>

          {renderCategs}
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
  search: {
    position: "relative",
    alignItems: "center",
    flexDirection: "row",
    height: 50,
    width: "100%",
  },
});
