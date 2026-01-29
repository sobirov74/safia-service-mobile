import { getMe } from "@/api/me";
import { getMyTrainings } from "@/api/training";
import CalendarIcon from "@/assets/icons/calendar.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import { DateTimePicker } from "@/components/MainDatepicker";
import MyBottomSheet from "@/components/MyBottomSheet";
import OrderItem from "@/components/ui/OrderItem";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { yearMonthDate } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import { useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [createdAt, setCreatedAt] = useState<Date>();
  const sheetRef = useRef<BottomSheetModal>(null);
  const [isActive, setIsSctive] = useState(1);
  const { data: me } = getMe({});

  const { data: requests, isLoading } = getMyTrainings({
    ...(!!createdAt && {
      created_at_from: dayjs(createdAt).startOf("D").format(yearMonthDate),
      created_at_to: dayjs(createdAt).endOf("D").format(yearMonthDate),
    }),
    ...(isActive && { status: "IN_PROGRESS" }),
    created_by: me?.id,
  });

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

  const onCancel = () => sheetRef.current?.close();

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader
        title={t("my_requests")}
        rightChild={
          <Pressable
            onPress={handlePresentModalPress}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
          >
            <CalendarIcon
              color={isDark ? baseColors.white : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer hasFlatlist>
        <MyBottomSheet snapPoints={["70%", "70%"]} sheetRef={sheetRef}>
          <BottomSheetHeader label={t("date")} onClose={handleCloseModal} />

          <View
            style={{
              width: "100%",
              height: "85%",
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
              padding: 16,
              borderRadius: 20,
            }}
          >
            <DateTimePicker
              initial={createdAt}
              onConfirm={onConfirm}
              onCancel={onCancel}
            />
          </View>
        </MyBottomSheet>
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
              color: !isDark && !isActive ? baseColors.black : baseColors.white,
            }}
            onPress={() => setIsSctive(1)}
            title={t("actives")}
            variant={!!isActive ? "primary" : "secondary"}
          />
          <MainButton
            style={{ flex: 1 }}
            textStyle={{
              color:
                !isDark && !!isActive ? baseColors.black : baseColors.white,
            }}
            onPress={() => setIsSctive(0)}
            variant={!isActive ? "primary" : "secondary"}
            title={t("all")}
          />
        </View>

        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            marginBottom: 20,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {/* ====================================== */}
          {!!requests?.items?.length ? (
            <FlatList
              data={requests?.items}
              style={{ paddingBottom: 30 }}
              keyExtractor={(e) => e.id}
              renderItem={({ item }) => (
                <OrderItem
                  data={{
                    ...item,
                    status: item.status_code,
                    request_num: item.number,
                    category: { name: item.training_type?.name! },
                    description: `${item.comment}\n${t("shift")}: ${
                      item.shift
                    }\n${t("employee_name")}: ${item.full_name}`,
                  }}
                  departmentName={t("training_requests")}
                  colorScheme={colorScheme}
                  onNavigate={() =>
                    router.push(
                      `/training/my-requests/${item.id}?request_num=${item.number}`
                    )
                  }
                />
              )}
            />
          ) : (
            <EmptyList />
          )}
        </View>
      </PageContainer>
    </>
  );
};

const styles = StyleSheet.create({
  orderItem: {
    borderRadius: 20,

    padding: 12,
    gap: 12,
    alignItems: "flex-start",
    justifyContent: "space-between",
    position: "relative",
    marginBottom: 12,
  },
  smsIcon: {
    position: "absolute",
    top: 6,
    right: 6,
    borderColor: baseColors.white,
    borderWidth: 2,
    borderRadius: "50%",

    zIndex: 10,
    height: 12,
    width: 12,
  },
  middleBlock: {
    padding: 8,
    borderRadius: 16,

    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
});

export default Page;
