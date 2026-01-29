import { getNews, NewsRes } from "@/api/news";
import { getNotificationLogsInfinite } from "@/api/notifications";
import SmsIcon from "@/assets/icons/sms.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors } from "@/constants/Colors";
import { dateTimeFormatWeb } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";

import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";

const Notifications = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === "dark";
  const [is_active, $is_active] = useState(1);
  const sheetRef = useRef<BottomSheetModal>(null);
  const [selected_news, $selected_news] = useState<NewsRes>();

  const {
    data: news,
    isLoading: newsLoading,
    refetch: newsRefetch,
    isRefetching: newsFetching,
  } = getNews({
    status: 1,
    enabled: !is_active,
  });

  const {
    data: notifications,
    isLoading: notificationLoading,
    refetch: noticeRefetch,
    isRefetching: noticeFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = getNotificationLogsInfinite({
    enabled: !!is_active,
  });

  const handleNews = useCallback(
    (e: NewsRes) => {
      sheetRef.current?.present();
      $selected_news(e);
    },
    [$selected_news]
  );

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const keyExtractor = useCallback((item: any) => item.id?.toString(), []);

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const items = useMemo(() => {
    if (!notifications?.pages?.length) return [];
    return notifications.pages.flatMap((p) => p.items ?? []);
  }, [notifications]);

  const ListFooter = useMemo(() => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={{ paddingVertical: 16 }}>
        <ActivityIndicator />
      </View>
    );
  }, [isFetchingNextPage]);

  const renderNews = useMemo(() => {
    if (!is_active)
      return (
        <>
          <MyBottomSheet
            hasScroll
            snapPoints={["65%", "100%"]}
            sheetRef={sheetRef}
          >
            <BottomSheetHeader onClose={handleCloseModal} label={t("news")} />
            <WhiteContainer>
              <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
                {selected_news?.title}
              </Typography>

              <Typography style={{ marginTop: 20, overflow: "scroll" }}>
                {selected_news?.description}
              </Typography>
            </WhiteContainer>
          </MyBottomSheet>
          <FlatList
            style={{
              padding: 16,
              borderRadius: 20,
              marginTop: 12,
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            }}
            refreshControl={
              <RefreshControl
                refreshing={newsFetching}
                onRefresh={newsRefetch}
              />
            }
            contentContainerStyle={!news?.length && { height: "100%" }}
            data={news}
            ListEmptyComponent={<EmptyList />}
            keyExtractor={(e) => e.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handleNews(item)}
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
                    ...styles.middleBlock,
                    ...styles.blockShadow,
                  }}
                >
                  {/* <View
                    style={{ ...styles.smsIcon, backgroundColor: "#CF0000" }}
                  /> */}
                  <SmsIcon
                    color={isDark ? baseColors.textGray : baseColors.black}
                  />
                </View>

                <View>
                  <Typography>
                    {item.title?.slice(0, 25)}{" "}
                    {item.title?.length > 25 ? "..." : ""}
                  </Typography>

                  <Typography
                    type="secondary"
                    style={{ fontSize: 14, maxWidth: "85%" }}
                  >
                    {item.description?.slice(0, 55)}{" "}
                    {item.description?.length > 55 ? "..." : ""}
                  </Typography>

                  <Typography style={{ fontSize: 12, marginTop: 8 }}>
                    {dayjs(item.created_at).format(dateTimeFormatWeb)}
                  </Typography>
                </View>
              </Pressable>
            )}
          />
        </>
      );
  }, [is_active, news, selected_news, isDark, t, newsFetching]);

  const renderNotifications = useMemo(() => {
    if (!!is_active)
      return (
        <FlatList
          initialNumToRender={30}
          onEndReachedThreshold={0.5}
          onEndReached={onEndReached}
          ListEmptyComponent={<EmptyList />}
          data={items}
          ListFooterComponent={ListFooter}
          refreshControl={
            <RefreshControl
              refreshing={noticeFetching}
              onRefresh={noticeRefetch}
            />
          }
          contentContainerStyle={!items?.length && { height: "100%" }}
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            flex: 1,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
          keyExtractor={keyExtractor}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push(
                  `${item?.department_code}/my-requests/${item.request_id}` as any
                )
              }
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
                  ...styles.middleBlock,
                  ...styles.blockShadow,
                }}
              >
                {/* <View
                  style={{ ...styles.smsIcon, backgroundColor: "#03A803" }}
                /> */}
                <SmsIcon
                  color={isDark ? baseColors.textGray : baseColors.black}
                />
              </View>

              <View>
                <Typography>
                  {/* {t("your_order")}{" "}
                  <Typography style={{ color: "#03A803" }}>
                    {t("accepted_notice")}
                  </Typography> */}
                  {item.title?.slice(0, 25)}{" "}
                  {item.title?.length > 25 ? "..." : ""}
                </Typography>

                <Typography
                  type="secondary"
                  style={{ fontSize: 14, maxWidth: "85%" }}
                >
                  {item.message?.slice(0, 55)}{" "}
                  {item.message?.length > 55 ? "..." : ""}
                </Typography>

                <Typography style={{ fontSize: 12, marginTop: 8 }}>
                  {dayjs(item.created_at).format(dateTimeFormatWeb)}
                </Typography>
              </View>

              <View style={{ position: "absolute", top: 12, right: 12 }}>
                <Typography style={{ fontSize: 14 }}>
                  #{item.request_num}
                </Typography>
              </View>
            </Pressable>
          )}
        />
      );
  }, [is_active, isDark, t, notifications, noticeFetching]);

  return (
    <>
      <Loading visible={newsLoading || notificationLoading} />
      <MainHeader title={t("notifications")} />
      <PageContainer hasFlatlist>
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
            title={t("notices")}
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
            title={t("news")}
          />
        </View>

        {renderNews}
        {renderNotifications}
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
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 12,
    alignItems: "flex-start",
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

export default Notifications;
