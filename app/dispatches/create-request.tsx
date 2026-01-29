import { getDepartment } from "@/api/departments";
import { getDispatchPositions } from "@/api/dispatches";
import { getMe } from "@/api/me";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CalendarIcon from "@/assets/icons/calendar.svg";
import CallingIcon from "@/assets/icons/calling.svg";
import SearchIcon from "@/assets/icons/search.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { MainImagePicker } from "@/components/ImagePicker";
import Loading from "@/components/Loader";
import { DateTimePicker } from "@/components/MainDatepicker";
import MainInput from "@/components/MainInput";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import useAuthStore from "@/store/auth";
import { DispatchPositionRes } from "@/types/dispatches";
import toast from "@/utils/toast";
import { isValidPhone } from "@/utils/valid-phone";
import { dateMonthYear } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

enum BottomSheet {
  position = "position",
  shift = "shift",
  date = "date",
}

const Shifts = [
  { id: 1, name: 1 },
  { id: 2, name: 2 },
  { id: 3, name: 3 },
];

const Page = () => {
  const { t } = useTranslation();

  const phoneRef = useRef<any>(null);
  const router = useRouter();
  const { branch } = useAuthStore();
  const { data: me } = getMe({});
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const commentRef = useRef(null);
  const commentVal = useRef("");
  const phoneVal = useRef("");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [position, setPosition] = useState<DispatchPositionRes>();
  const [shift, setShift] = useState<number>();
  const [workDay, setWorkDay] = useState<Date>();
  const [searchCateg, $searchCateg] = useDebounce("");
  const [bottomSheet, setBottomSheet] = useState<BottomSheet>();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isLoading: deptLoading } = getDepartment({ id, enabled: !!id });

  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback((modal: BottomSheet) => {
    sheetRef.current?.present();
    setBottomSheet(modal);
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
    setBottomSheet(undefined);
  }, []);

  const { data: positions, isLoading } = getDispatchPositions({
    is_active: true,
    ...(!!searchCateg && { name: searchCateg }),
  });

  const handlePosition = (item: DispatchPositionRes) => {
    sheetRef.current?.close();
    setBottomSheet(undefined);
    setPosition(item);
  };

  const handleShift = (item: number) => {
    sheetRef.current?.close();
    setBottomSheet(undefined);
    setShift(item);
  };

  const onConfirm = (d: Date) => {
    setWorkDay(d);
    sheetRef.current?.close();
  };

  const handleRequest = () => {
    if (!position?.id) sheetRef.current?.present();
    else if (!phoneVal.current || !isValidPhone[phoneVal.current.length])
      phoneRef.current?.focus();
    else
      router.push({
        pathname: "/dispatches/preview",
        params: {
          position_id: position?.id!,
          position_name: position?.name!,
          client_name: me?.full_name!,
          client_id: me?.id!,
          shift,
          workDay: workDay?.toDateString(),
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          extra_phone: phoneVal.current,
          description: commentVal.current,
          files: JSON.stringify(uploadedFiles),
        },
      });
  };

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("comment_not_important")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current, colorScheme]);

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
  }, [phoneVal.current, colorScheme]);

  const renderContent = useMemo(() => {
    if (bottomSheet === BottomSheet.date)
      return (
        <DateTimePicker
          // initial={workDay}
          onConfirm={onConfirm}
          disablePassedDays
          onCancel={handleCloseModal}
        />
      );
    else
      return (
        <FlatList
          data={
            bottomSheet === BottomSheet.shift
              ? (Shifts as any)
              : positions?.items
          }
          keyExtractor={(e) => e.id}
          style={{ height: "50%" }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                bottomSheet === BottomSheet.shift
                  ? handleShift(item.id)
                  : handlePosition(item)
              }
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
  }, [positions, colorScheme, bottomSheet, workDay]);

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
            {t("select_user_position")}
          </Typography>
          <Pressable
            onPress={() => handlePresentModalPress(BottomSheet.position)}
            style={[
              styles.categorySelect,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <Typography type={!position?.id ? "secondary" : "base"}>
              {position?.name || t("select")}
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
          <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
            {t("select_shift")}
          </Typography>
          <Pressable
            onPress={() => handlePresentModalPress(BottomSheet.shift)}
            style={[
              styles.categorySelect,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <Typography type={!position?.id ? "secondary" : "base"}>
              {shift || t("shift")}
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
          <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
            {t("select_work_days")}
          </Typography>
          <Pressable
            onPress={() => handlePresentModalPress(BottomSheet.date)}
            style={[
              styles.categorySelect,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <Typography type={!position?.id ? "secondary" : "base"}>
              {dayjs(workDay).format(dateMonthYear) || t("date")}
            </Typography>
            <CalendarIcon
              color={isDark ? baseColors.white : baseColors.black}
            />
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
          <MainImagePicker onChange={(e) => setUploadedFiles(e)} />
        </View>
      </PageContainer>
      <View
        style={[
          blockShadow,
          {
            padding: 16,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <MainButton size="large" title={t("to_next")} onPress={handleRequest} />
      </View>

      <MyBottomSheet sheetRef={sheetRef} snapPoints={["70%", "70%"]}>
        <BottomSheetHeader label={t("select")} onClose={handleCloseModal} />

        <View
          style={[
            whiteBlock,
            {
              height: "90%",
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          {bottomSheet === BottomSheet.position && (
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
                style={[
                  styles.input,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                    color: !isDark ? baseColors.black600 : baseColors.baseBg,
                  },
                ]}
                onChangeText={(e) => $searchCateg(e)}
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
