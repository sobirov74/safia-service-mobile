import ArrowIcon from "@/assets/icons/arrow.svg";
import CalendarIcon from "@/assets/icons/calendar.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import { DateRange, DateRangePicker } from "@/components/DateRangePicker";
import MainHeader from "@/components/Header";
import MyBottomSheet from "@/components/MyBottomSheet";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { yearMonthDate } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import {
  Href,
  Slot,
  useGlobalSearchParams,
  usePathname,
  useRouter,
} from "expo-router";
import { useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

const filters = [
  { id: 1, label: "newss", route: "new" },
  { id: 2, label: "top_minuses", route: "top-minuses" },
  { id: 3, label: "archieve", route: "archieve" },
];

export default function Layout() {
  const { t } = useTranslation();
  const sheetRef = useRef<BottomSheetModal>(null);

  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const pathname = usePathname();

  const {
    start_date = dayjs().startOf("month").format(yearMonthDate),
    finish_date = dayjs().format(yearMonthDate),
    id,
    name,
  } = useGlobalSearchParams<{
    start_date: string;
    finish_date: string;
    id: string;
    name: string;
  }>();

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleConfirm = (range: DateRange) => {
    router.setParams({
      start_date: dayjs(range.startDate).format(yearMonthDate),
      finish_date: dayjs(range.endDate).format(yearMonthDate),
    });
    handleCloseModal();
  };

  return (
    <>
      <MainHeader
        title={name || t("results")}
        hasBackBtn={false}
        leftChild={
          <Pressable
            style={styles.backBtn}
            onPress={() => (!!id ? router.back() : router.dismissTo("/tasker"))}
          >
            <ArrowIcon color={baseColors.primary} width={20} height={20} />
          </Pressable>
        }
        rightChild={
          !pathname.includes("new") &&
          !id && (
            <Pressable
              onPress={handlePresentModalPress}
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
                ...styles.middleBlock,
              }}
            >
              <CalendarIcon
                color={isDark ? baseColors.white : baseColors.black}
              />
            </Pressable>
          )
        }
      />

      <MyBottomSheet snapPoints={["100%", "100%"]} sheetRef={sheetRef}>
        <BottomSheetHeader
          label={t("select_dates")}
          onClose={handleCloseModal}
        />

        <View
          style={{
            width: "100%",
            height: "85%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            padding: 16,
            borderRadius: 20,
          }}
        >
          <DateRangePicker
            initialEnd={dayjs(finish_date).toDate()}
            initialStart={dayjs(start_date).toDate()}
            onConfirm={handleConfirm}
          />
        </View>
      </MyBottomSheet>
      {!id && (
        <View
          style={{
            borderBottomColor: Colors[colorScheme || "light"].border,
            borderBottomWidth: 1,
          }}
        />
      )}

      <PageContainer style={{ minHeight: "100%", flex: 1 }} hasFlatlist>
        {!id && (
          <WhiteContainer
            style={{
              marginTop: 0,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
            }}
          >
            <FlatList
              horizontal
              data={filters}
              initialNumToRender={10}
              keyExtractor={(_, idx) => `${idx}`}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => {
                const active = pathname.includes(item.route);
                return (
                  <MainButton
                    variant={active ? "primary" : "secondary"}
                    title={t(item.label)}
                    onPress={() =>
                      router.navigate(`/tasker/feedback/${item.route}` as Href)
                    }
                    textStyle={{
                      color: active
                        ? baseColors.white
                        : isDark
                        ? baseColors.white
                        : baseColors.black,
                    }}
                    style={{
                      marginRight: 12,
                      height: 40,
                    }}
                  />
                );
              }}
            />
          </WhiteContainer>
        )}
        <Slot />
      </PageContainer>
    </>
  );
}
const styles = StyleSheet.create({
  backBtn: {
    transform: [{ rotate: "180deg" }],
    width: 60,
    paddingVertical: 12,
    alignItems: "flex-end",
  },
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
});
