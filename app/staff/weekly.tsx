import { getMe } from "@/api/me";
import { getStaffMenuWeekly } from "@/api/staff";
import ArrowIcon from "@/assets/icons/arrow.svg";
import DangerIcon from "@/assets/icons/cross-danger.svg";
import SuccessIcon from "@/assets/icons/tick-success.svg";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useProgressViewOffset } from "@/hooks/useProgressView";
import useAuthStore from "@/store/auth";
import { yearMonthDate } from "@/utils/vars";
import { weekDays } from "@/utils/weekDays";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isBetween from "dayjs/plugin/isBetween";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";

dayjs.extend(isBetween);
dayjs.extend(customParseFormat);

const DailyTasks = () => {
  const { t } = useTranslation();
  const { branch } = useAuthStore();
  const { data: me } = getMe({});

  const company_id = useMemo(() => {
    if (!branch?.company_id && !!me?.branches.length)
      return me?.branches?.find((item) => item.branch?.id === branch?.id)
        ?.branch?.company?.id;
  }, [branch?.company_id, me?.branches]);

  const { data, isLoading, refetch, isFetching } = getStaffMenuWeekly({
    supplier_id: branch?.company_id || company_id,
    branch_id: branch?.id!,
    enabled: !!company_id || !!branch?.company_id,
  });

  const progressOffset = useProgressViewOffset();

  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const handleNavigate = ({
    id,
    date,
    weekday,
  }: {
    // start: string;
    date: string;
    id: string;
    weekday: string;
  }) => {
    router.push({ pathname: `/staff/daily`, params: { id, date, weekday } });
  };

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={t("order_for_week")} />
      <PageContainer style={{ minHeight: "100%", flex: 1 }} hasFlatlist>
        <WhiteContainer>
          <FlatList
            progressViewOffset={progressOffset}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={!data?.days?.length && styles.hFull}
            style={styles.hFull}
            ListEmptyComponent={<EmptyList />}
            keyExtractor={(e) => e.date}
            refreshControl={
              <RefreshControl refreshing={isFetching} onRefresh={refetch} />
            }
            data={data?.days}
            renderItem={({ item }) => (
              <Pressable
                disabled={item.is_ordered || dayjs().isAfter(dayjs(item.date))}
                onPress={() =>
                  handleNavigate({
                    id: item.menu?.id || "",
                    date: item.date,
                    weekday: `${item.weekday}`,
                  })
                }
                style={[
                  styles.item,
                  {
                    backgroundColor: !item.is_ordered
                      ? "#FFC4C4"
                      : isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                  },
                ]}
              >
                <View style={styles.dflex}>
                  <Typography weight={Weight.bold} style={{ maxWidth: "80%" }}>
                    {!!item.menu?.products?.length
                      ? item.menu?.products?.map((prod) => prod.name).join(", ")
                      : t("unknown_yet")}
                  </Typography>
                  <View
                    style={[
                      styles.arrowBtn,
                      {
                        backgroundColor: isDark
                          ? baseColors.black800
                          : baseColors.white,
                      },
                    ]}
                  >
                    <ArrowIcon color={baseColors.primary} />
                  </View>
                </View>
                <View
                  style={{
                    borderBottomColor: Colors[colorScheme || "light"].border,
                    borderBottomWidth: 1,
                    marginVertical: 16,
                  }}
                />

                <View style={styles.icons}>
                  <Typography
                    type="secondary"
                    weight={Weight.bold}
                    style={{ fontSize: 14 }}
                  >
                    {!!item?.weekday?.toString() && t(weekDays[item.weekday])}{" "}
                    {dayjs(item.date, yearMonthDate).format("DD-MM")}
                  </Typography>
                  <View
                    style={[
                      styles.labelBtn,
                      {
                        backgroundColor: isDark
                          ? baseColors.black800
                          : baseColors.white,
                      },
                    ]}
                  >
                    <Typography>
                      {item.is_ordered ? t("ordered") : t("should_ordered")}
                    </Typography>
                    {item.is_ordered ? (
                      <SuccessIcon />
                    ) : (
                      <DangerIcon
                        color={Colors[colorScheme || "light"].danger}
                      />
                    )}
                  </View>
                </View>
              </Pressable>
            )}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default DailyTasks;

const styles = StyleSheet.create({
  hFull: {
    height: "90%",
  },
  arrowBtn: {
    height: 24,
    width: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  labelBtn: {
    borderRadius: 14,
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 4,
    flexDirection: "row",
    gap: 6,
  },
  dflex: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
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
  item: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 16,
  },
  icons: {
    gap: 16,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
