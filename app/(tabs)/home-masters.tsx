import { getAllMyRequestsCount } from "@/api/all-requests";
import { getMe } from "@/api/me";
import BookIcon from "@/assets/icons/book.svg";
import NotificationIcon from "@/assets/icons/notification.svg";
import StatsIcon from "@/assets/icons/status-up.svg";
import UserIcon from "@/assets/icons/user-primary.svg";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import MasterSearch from "@/components/ui/MasterSearch";
import TaskItem from "@/components/ui/TaskItem";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { RequestFilters } from "@/types/all-requests";
import { masterUrls } from "@/utils/spheres";
import { useRouter } from "expo-router";

import { useTranslation } from "react-i18next";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

const HomeMasters = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { data } = getMe({});

  const master = data?.master?.at(0);
  const department_id = master?.department_id || "";

  const {
    data: counts,
    isLoading: countLoading,
    refetch,
    isFetching,
  } = getAllMyRequestsCount({
    enabled: !!department_id && !!master?.id,
    url: masterUrls[department_id]?.counts_url,
    master_id: master?.id!,
  });

  return (
    <>
      <Loading visible={countLoading} />
      <MainHeader
        hasBackBtn={false}
        leftChild={
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              flex: 1,
            }}
          >
            <UserIcon color={baseColors.primary} />
            <Typography style={{ fontSize: 20 }} weight={Weight.bold}>
              {data?.full_name}
            </Typography>
          </View>
        }
        rightChild={
          <Pressable
            onPress={() => router.push("/notifications")}
            style={{
              ...styles.branchBlock,
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
            }}
          >
            <NotificationIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer hasFlatlist>
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
        >
          <MasterSearch />

          <WhiteContainer style={{ paddingTop: 8 }}>
            <Typography weight={Weight.bold}>{t("my_orders")}</Typography>

            <TaskItem
              onPress={() =>
                router.push({
                  pathname: "/master-requests",
                  params: { filter: RequestFilters.is_active },
                })
              }
              count={counts?.active_requests || 0}
              title={t("in_progress")}
            />
            <TaskItem
              count={counts?.delayed_requests || 0}
              title={t("expired_orders")}
              onPress={() =>
                router.push({
                  pathname: "/master-requests",
                  params: { filter: RequestFilters.delayed },
                })
              }
            />
            <TaskItem
              count={counts?.last_14_day_requests || 0}
              onPress={() =>
                router.push({
                  pathname: "/master-requests",
                  params: { filter: RequestFilters.last_14_days },
                })
              }
              title={t("closed_orders")}
              subTitle={t("last_days").replace("{num}", "14")}
            />
          </WhiteContainer>

          {!!counts?.active_tasks?.toString() && (
            <WhiteContainer style={{ paddingTop: 8 }}>
              <Typography weight={Weight.bold}>{t("my_tasks")}</Typography>

              <TaskItem
                onPress={() =>
                  router.push({
                    pathname: "/master-tasks",
                    params: { filter: RequestFilters.is_active },
                  })
                }
                count={counts?.active_tasks || 0}
                title={t("in_progress")}
              />
              <TaskItem
                count={counts?.delayed_tasks || 0}
                title={t("expired_orders")}
                onPress={() =>
                  router.push({
                    pathname: "/master-tasks",
                    params: { filter: RequestFilters.delayed },
                  })
                }
              />
              <TaskItem
                count={counts?.last_14_day_tasks || 0}
                onPress={() =>
                  router.push({
                    pathname: "/master-tasks",
                    params: {
                      filter: RequestFilters.last_14_days,
                    },
                  })
                }
                title={t("closed_orders")}
                subTitle={t("last_days").replace("{num}", "14")}
              />
            </WhiteContainer>
          )}

          <WhiteContainer
            style={{
              paddingTop: 8,
              flexDirection: "row",
              gap: 8,
              marginBottom: 40,
            }}
          >
            <View
              style={[
                styles.bottomItem,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View
                style={[
                  styles.counter,
                  {
                    backgroundColor: isDark
                      ? baseColors.black
                      : baseColors.white,
                  },
                ]}
              >
                <StatsIcon />
              </View>
              <Typography>{t("my_statistics")}</Typography>
            </View>
            <Pressable
              onPress={() => router.push("/knowledge-base")}
              style={[
                styles.bottomItem,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View
                style={[
                  styles.counter,
                  {
                    backgroundColor: isDark
                      ? baseColors.black
                      : baseColors.white,
                  },
                ]}
              >
                <BookIcon />
              </View>
              <Typography>{t("knowledge_center")}</Typography>
            </Pressable>
          </WhiteContainer>
        </ScrollView>
      </PageContainer>
    </>
  );
};

export default HomeMasters;

const styles = StyleSheet.create({
  branchBlock: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
    padding: 5,
    gap: 5,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  counter: {
    height: 50,
    width: 50,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    ...blockShadow,
  },
  bottomItem: {
    flex: 1,
    alignItems: "center",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    gap: 12,
  },
});
