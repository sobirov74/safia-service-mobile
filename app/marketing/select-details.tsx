import { getReglaments } from "@/api/departments";
import { getMarketingCategories } from "@/api/marketing";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CalendarIcon from "@/assets/icons/calendar.svg";
import ReglamentsIcon from "@/assets/icons/reglament.svg";
import SearchIcon from "@/assets/icons/search.svg";
import { BaseImage } from "@/components/BaseImage";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import { MainFilePicker } from "@/components/FileUploader";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import { DateTimePicker } from "@/components/MainDatepicker";
import MainInput from "@/components/MainInput";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { InstructionRes } from "@/types/departments";
import { MarketingCategoriesRes } from "@/types/marketing";
import { dateMonthYear, dateTimeFormatWeb } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

enum BottomSheet {
  deadline = "deadline",
  category = "category",
  reglament = "reglament",
  reglament_child = "reglament_child",
}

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
  const [deadline, setDeadline] = useState<Date>();
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [category, setCategory] = useState<MarketingCategoriesRes>();
  const [bottomSheet, setBottomSheet] = useState<BottomSheet>();
  const [selected, $selected] = useState<InstructionRes>();
  const { department_id, dept_name } = useLocalSearchParams<{
    department_id: string;
    dept_name: string;
  }>();

  const { data: reglaments, isLoading: reglamentsLoading } = getReglaments({
    enabled: !!dept_name,
    department: dept_name,
  });

  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback((modal: BottomSheet) => {
    sheetRef.current?.present();
    setBottomSheet(modal);
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
    setBottomSheet(undefined);
  }, []);

  const { data: categories, isLoading } = getMarketingCategories({
    department_id,
  });

  const handleCategory = (item: MarketingCategoriesRes) => {
    sheetRef.current?.close();
    setCategory(item);
  };

  const onConfirm = (d: Date) => {
    setDeadline(d);
    sheetRef.current?.close();
  };

  const handleRequest = () => {
    if (!category?.id) sheetRef.current?.present();
    else if (!commentVal.current) commentRef.current?.focus();
    else if (!phoneVal.current) phoneRef.current?.focus();
    else
      router.push({
        pathname: "/marketing/preview",
        params: {
          category_id: category?.id!,
          category_name: category?.name!,
          deadline: deadline?.toISOString(),
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          description: commentVal.current,
          extra_phone: phoneVal.current,
          files: JSON.stringify(uploadedFiles),
        },
      });
  };

  const handleItem = (e: InstructionRes) => {
    handlePresentModalPress(BottomSheet.reglament_child);
    $selected(e);
  };

  const renderContent = useMemo(() => {
    if (bottomSheet === BottomSheet.category)
      return (
        <FlatList
          data={categories}
          style={{}}
          showsVerticalScrollIndicator={false}
          keyExtractor={(e) => e.id}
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
    if (bottomSheet === BottomSheet.deadline)
      return (
        <DateTimePicker onConfirm={onConfirm} onCancel={handleCloseModal} />
      );
    if (bottomSheet === BottomSheet.reglament_child)
      return (
        <View>
          <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
            {selected?.title}
          </Typography>

          <Typography style={{ marginTop: 20 }}>
            {selected?.description}
          </Typography>
        </View>
      );

    if (bottomSheet === BottomSheet.reglament)
      return (
        <FlatList
          data={reglaments}
          initialNumToRender={10}
          showsVerticalScrollIndicator={false}
          style={styles.hFull}
          contentContainerStyle={!reglaments?.length && styles.hFull}
          ListEmptyComponent={<EmptyList />}
          keyExtractor={(e) => e.id}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => handleItem(item)}
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                ...styles.pressable,
              }}
            >
              <View
                style={{
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  ...styles.reglamentImage,
                }}
              >
                <BaseImage
                  source={item.image}
                  style={{
                    minHeight: 50,
                    height: "100%",
                    minWidth: 50,
                    width: "100%",
                    flex: 1,
                    borderRadius: 16,
                    overflow: "hidden",
                    maxWidth: 50,
                  }}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Typography
                  ellipsizeMode="tail"
                  style={{ width: 200 }}
                  numberOfLines={1}
                >
                  {item.title}
                </Typography>

                <Typography
                  type="secondary"
                  ellipsizeMode="tail"
                  numberOfLines={1}
                  style={{ fontSize: 14, width: 200 }}
                >
                  {item.description}
                </Typography>

                <Typography style={{ fontSize: 12, marginTop: 8 }}>
                  {dayjs(item.created_at).format(dateTimeFormatWeb)}
                </Typography>
              </View>
            </Pressable>
          )}
        />
      );
  }, [bottomSheet, colorScheme, categories, deadline, selected]);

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
  }, [commentVal?.current, colorScheme]);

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
  }, [phoneVal?.current, colorScheme]);

  return (
    <>
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            onPress={() => handlePresentModalPress(BottomSheet.reglament)}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
            }}
          >
            <ReglamentsIcon />
          </Pressable>
        }
      />

      <Loading visible={isLoading || reglamentsLoading} />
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
            onPress={() => handlePresentModalPress(BottomSheet.category)}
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

        {category?.deadline_start_from === "in_app" && (
          <View
            style={{
              padding: 16,
              borderRadius: 20,
              marginTop: 12,
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            }}
          >
            <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
              {t("deadline")}
            </Typography>
            <Pressable
              onPress={() => handlePresentModalPress(BottomSheet.deadline)}
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                ...styles.categorySelect,
              }}
            >
              <Typography type={!category?.id ? "secondary" : "base"}>
                {!!deadline
                  ? dayjs(deadline).format(dateMonthYear)
                  : t("deadline")}
              </Typography>
              <CalendarIcon
                color={isDark ? baseColors.white : baseColors.black}
              />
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
          <MainFilePicker onChange={(e) => setUploadedFiles(e)} />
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

      <MyBottomSheet
        hasScroll={bottomSheet === BottomSheet.reglament_child}
        sheetRef={sheetRef}
        snapPoints={["90%", "90%"]}
      >
        <BottomSheetHeader label={t("select")} onClose={handleCloseModal} />

        <View
          style={{
            ...whiteBlock,
            height: "90%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {bottomSheet === BottomSheet.category && (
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
                placeholderTextColor={baseColors.lightTextGray}
                placeholder={t("search_category")}
              />
            </View>
          )}

          {renderContent}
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
    ...blockShadow,
  },
  reglamentImage: {
    padding: 8,
    borderRadius: 16,
    alignItems: "flex-start",
    alignSelf: "flex-start",
    position: "relative",
    ...blockShadow,
  },
  hFull: { height: "100%" },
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
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 12,
    alignItems: "flex-start",
    justifyContent: "space-between",
    position: "relative",
    marginBottom: 12,
  },
});
