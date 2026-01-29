import ArrowIcon from "@/assets/icons/arrow.svg";
import CalendarIcon from "@/assets/icons/calendar.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { DateTimePicker } from "@/components/MainDatepicker";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { ReportType } from "@/types/reports";
import { yearMonthDate } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import { useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const router = useRouter();
  const [isWeekly, setIsWeekly] = useState(0);
  const [createdAt, setCreatedAt] = useState<Date>(
    dayjs().add(-1, "day").toDate(),
  );
  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const onConfirm = (d: Date) => {
    setCreatedAt(d);
    sheetRef.current?.close();
  };

  const handleSelect = (item: ReportType) => {
    router.push({
      pathname: "/analytics/show-report",
      params: {
        date: dayjs(createdAt).format(yearMonthDate),
        report_type: item,
        weekly: isWeekly,
      },
    });
  };

  return (
    <>
      <MyBottomSheet snapPoints={["90%", "90%"]} sheetRef={sheetRef}>
        <BottomSheetHeader label={t("date")} onClose={handleCloseModal} />

        <View
          style={{
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            width: "100%",
            height: "85%",
            padding: 16,
            borderRadius: 20,
          }}
        >
          <DateTimePicker
            initial={createdAt}
            onConfirm={onConfirm}
            onCancel={handleCloseModal}
          />
        </View>
      </MyBottomSheet>
      <MainHeader
        title={t("analytics")}
        rightChild={
          <Pressable
            onPress={handlePresentModalPress}
            style={[
              styles.middleBlock,
              blockShadow,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
            ]}
          >
            <CalendarIcon
              color={isDark ? baseColors.white : baseColors.black}
            />
          </Pressable>
        }
      />
      <PageContainer hasFlatlist>
        <WhiteContainer>
          <View
            style={{
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
              gap: 12,
              flexDirection: "row",
            }}
          >
            <MainButton
              style={{ flex: 1 }}
              textStyle={{
                color:
                  !isDark && !!isWeekly ? baseColors.black : baseColors.white,
              }}
              onPress={() => setIsWeekly(0)}
              title={t("daily")}
              variant={!isWeekly ? "primary" : "secondary"}
            />
            <MainButton
              style={{ flex: 1 }}
              textStyle={{
                color:
                  !isDark && !isWeekly ? baseColors.black : baseColors.white,
              }}
              onPress={() => setIsWeekly(1)}
              variant={!!isWeekly ? "primary" : "secondary"}
              title={t("weekly")}
            />
          </View>

          <FlatList
            data={Object.keys(ReportType)}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handleSelect(item as ReportType)}
                style={[
                  styles.pressable,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    flex: 1,
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 12,
                      // justifyContent: "space-between",
                    }}
                  >
                    <View
                      style={[
                        styles.info,
                        // blockShadow,
                        {
                          backgroundColor: isDark
                            ? baseColors.black800
                            : baseColors.white,
                        },
                      ]}
                    ></View>

                    <Typography style={{ maxWidth: 200 }}>
                      {item.replaceAll("_", " ")}
                    </Typography>
                  </View>
                  <ArrowIcon
                    color={baseColors.primary}
                    style={{ marginRight: 8 }}
                  />
                </View>
              </Pressable>
            )}
          />
        </WhiteContainer>
      </PageContainer>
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
  info: {
    padding: 8,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
  },
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 6,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
  },
});
