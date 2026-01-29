import { getDepartment } from "@/api/departments";
import { getItCategories } from "@/api/it";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CallingIcon from "@/assets/icons/calling.svg";
import SearchIcon from "@/assets/icons/search.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { ImagePickerRefType, MainImagePicker } from "@/components/ImagePicker";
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
import { ItCategoriesRes } from "@/types/it";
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
  const pickerRef = useRef<ImagePickerRefType | null>(null);
  const router = useRouter();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const [uploaded_files, $uploaded_files] = useState<string[]>([]);
  const [category, $category] = useState<ItCategoriesRes>();

  const isDark = colorScheme === "dark";

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const [searchCateg, $searchCateg] = useDebounce("");
  const { data, isLoading: deptLoading } = getDepartment({ id, enabled: !!id });
  const { data: categories, isLoading } = getItCategories({
    ...(!!searchCateg && { name: searchCateg }),
  });
  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleCategory = (item: ItCategoriesRes) => {
    sheetRef.current?.close();
    $category(item);
  };

  const handleRequest = () => {
    if (!category?.id) sheetRef.current?.present();
    else if (!commentVal.current) commentRef.current?.focus();
    else if (!phoneVal.current) phoneRef.current?.focus();
    else if (!uploaded_files.length) pickerRef.current?.pickImage();
    else
      router.push({
        pathname: "/it/preview",
        params: {
          category_id: category?.id!,
          category_name: category?.name!,
          deadline_hours: category?.deadline_hours,
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          extra_phone: phoneVal.current,
          description: commentVal.current,
          files: JSON.stringify(uploaded_files),
        },
      });
  };

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("input_comment_order")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current]);

  const renderCategs = useMemo(() => {
    return (
      <FlatList
        data={categories}
        keyExtractor={(e) => e.id}
        showsVerticalScrollIndicator={false}
        style={{ height: "50%" }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleCategory(item)}
            style={[
              styles.categoryItem,
              {
                borderBottomColor: !isDark
                  ? baseColors.baseBg
                  : baseColors.black600,
              },
            ]}
          >
            <Typography>{item.name}</Typography>
            <ArrowIcon color={baseColors.primary} />
          </Pressable>
        )}
      />
    );
  }, [categories]);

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
                toast(`Could not open dialer: ${err}`)
              )
            }
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <Loading visible={isLoading} />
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
            {t("select_category_problem")}
          </Typography>
          <Pressable
            onPress={handlePresentModalPress}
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
          <MainImagePicker
            ref={pickerRef}
            onChange={(e) => $uploaded_files(e)}
          />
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
