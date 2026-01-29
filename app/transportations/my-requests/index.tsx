import { getMyTransportationRequests } from "@/api/transportation";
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
  const [created_at, $created_at] = useState<Date>();
  const sheetRef = useRef<BottomSheetModal>(null);
  const [is_active, $is_active] = useState(1);

  const { data: requests, isLoading } = getMyTransportationRequests({
    ...(!!created_at && {
      created_at: dayjs(created_at).format(yearMonthDate),
    }),
    is_active,
  });

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const onConfirm = (d: Date) => {
    $created_at(d);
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
              ...styles.blockShadow,
            }}
          >
            <CalendarIcon
              color={isDark ? baseColors.white : baseColors.black}
            />
          </Pressable>
        }
      />

      {/* BottomSheetModal component */}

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
              initial={created_at}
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
              color:
                !isDark && !is_active ? baseColors.black : baseColors.white,
            }}
            onPress={() => $is_active(1)}
            title={t("actives")}
            variant={!!is_active ? "primary" : "secondary"}
          />
          <MainButton
            style={{ flex: 1 }}
            textStyle={{
              color:
                !isDark && !!is_active ? baseColors.black : baseColors.white,
            }}
            onPress={() => $is_active(0)}
            variant={!is_active ? "primary" : "secondary"}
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
                  data={item}
                  departmentName={t("transportation")}
                  colorScheme={colorScheme}
                  onNavigate={() =>
                    router.push(
                      `/transportations/my-requests/${item.id}?request_num=${item.request_num}`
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
  blockShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
  },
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
