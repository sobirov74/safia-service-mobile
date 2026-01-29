import { getMasterRequests } from "@/api/all-requests";
import { getMe } from "@/api/me";
import ArrowIcon from "@/assets/icons/arrows.svg";
import MapIcon from "@/assets/icons/map.svg";
import ListIcon from "@/assets/icons/task.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MyBottomSheet from "@/components/MyBottomSheet";
import { RadioButton } from "@/components/RadioButton";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { RequestFilters, RequestOrderBy } from "@/types/all-requests";
import { masterUrls } from "@/utils/spheres";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import MasterRequestPage, { SortingTypes } from ".";
import MapScreen from "./map-screen";

export type Params = {
  filter: RequestFilters;
  order_by: RequestOrderBy;
  is_task?: string;
};

const sortingVals: SortingTypes[] = [
  { name: "with_created_date", value: "created_at" },
  { name: "with_urgency", value: "is_urgent" },
  { name: "with_deadline", value: "deadline" },
];

const titles: Record<string, string> = {
  [RequestFilters.delayed]: "expired_orders",
  [RequestFilters.is_active]: "in_progress",
  [RequestFilters.last_14_days]: "closed_orders",
};

export default function MasterRequestsLayout() {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { filter, is_task } = useLocalSearchParams<Params>();
  const [is_active, $is_active] = useState(1);
  const sheetRef = useRef<BottomSheetModal>(null);
  const [selectedSort, $selectedSort] = useState<SortingTypes>(sortingVals[0]);

  const { data: me } = getMe({});
  const master = me?.master?.at(0);
  const department_id = master?.department_id || "";

  const { data, isLoading, refetch, isFetching } = getMasterRequests({
    enabled:
      (!!department_id && !!master?.id) ||
      (!!is_task && !!masterUrls[department_id]?.task_url),
    url: masterUrls[department_id]?.[is_task ? "task_url" : "url"]!,
    master_id: master?.id,
    filter,
    ...(!!selectedSort?.value && { order_by: selectedSort?.value }),
  });

  const handleSelectedSort = (e: SortingTypes) => {
    $selectedSort(e);
    sheetRef.current?.close();
  };

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  return (
    <>
      <Loading visible={isLoading} />
      <MyBottomSheet snapPoints={["50%", "50%"]} sheetRef={sheetRef}>
        <BottomSheetHeader label={t("to_sort")} onClose={handleCloseModal} />
        <View
          style={{
            width: "100%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            padding: 16,
            borderRadius: 20,
          }}
        >
          <FlatList
            data={sortingVals}
            keyExtractor={(item) => item.value}
            renderItem={({ item }) => (
              <RadioButton
                value={item.value}
                style={{
                  width: "100%",
                  flexDirection: "row-reverse",
                  justifyContent: "space-between",
                  paddingVertical: 8,
                  borderBottomColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                  borderBottomWidth: 1,
                }}
                backgroundColor={isDark ? baseColors.black600 : "#EFEEEA"}
                label={t(item.name)}
                onPress={() => handleSelectedSort(item)}
                selected={selectedSort?.value === item.value}
              />
            )}
          />
        </View>
      </MyBottomSheet>
      <MainHeader
        title={t(titles[filter])}
        rightChild={
          <Pressable
            onPress={handlePresentModalPress}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
            }}
          >
            <ArrowIcon color={isDark ? baseColors.primary : baseColors.black} />
          </Pressable>
        }
      />

      <View
        style={{
          paddingVertical: 8,
          paddingHorizontal: 12,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          borderTopColor: isDark ? "#414141" : "#EFEEEA",
          borderTopWidth: 1,

          gap: 12,
          flexDirection: "row",
        }}
      >
        <MainButton
          style={{ flex: 1 }}
          textStyle={{
            color: !isDark && !is_active ? baseColors.black : baseColors.white,
          }}
          onPress={() => $is_active(1)}
          title={t("list")}
          variant={!!is_active ? "primary" : "secondary"}
          icon={
            <ListIcon
              color={
                !isDark && !is_active ? baseColors.primary : baseColors.white
              }
            />
          }
          iconPosition="right"
        />
        <MainButton
          style={{ flex: 1 }}
          textStyle={{
            color: !isDark && !!is_active ? baseColors.black : baseColors.white,
          }}
          onPress={() => $is_active(0)}
          variant={!is_active ? "primary" : "secondary"}
          title={t("map")}
          icon={
            <MapIcon
              color={
                !isDark && !!is_active ? baseColors.primary : baseColors.white
              }
            />
          }
          iconPosition="right"
        />
      </View>

      {is_active ? (
        <MasterRequestPage
          data={data}
          refetch={refetch}
          loading={isLoading || isFetching}
        />
      ) : (
        <MapScreen selectedSort={selectedSort} />
      )}

      {/* {children} */}
    </>
  );
}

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
});
