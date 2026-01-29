import { getDailyCheckLists } from "@/api/tasker";
import ArrowIcon from "@/assets/icons/arrow.svg";
import DangerIcon from "@/assets/icons/cross-danger.svg";
import WarnIcon from "@/assets/icons/info-warn.svg";
import SuccessIcon from "@/assets/icons/tick-success.svg";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useProgressViewOffset } from "@/hooks/useProgressView";
import useAuthStore from "@/store/auth";
import toast from "@/utils/toast";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isBetween from "dayjs/plugin/isBetween";
import { useRouter } from "expo-router";
import { ReactNode } from "react";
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

const today = new Date();

const DailyTasks = () => {
  const { t } = useTranslation();
  const { branch } = useAuthStore();
  const { data, isLoading, refetch, isFetching } = getDailyCheckLists({
    branch_id: branch?.id!,
    tz: branch?.timezone,
  });

  const progressOffset = useProgressViewOffset();

  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const statusObj: Record<number, ReactNode> = {
    [0]: <WarnIcon />,
    [1]: <SuccessIcon />,
    [2]: <DangerIcon color={Colors[colorScheme || "light"].danger} />,
  };

  const handleNavigate = ({
    start,
    end,
    id,
  }: {
    start: string;
    end: string;
    id: string;
  }) => {
    const startTime = dayjs(start, "HH:mm");
    const endTime = dayjs(end, "HH:mm");
    if (dayjs(today).isBetween(startTime, endTime, null, "[]"))
      router.push(`/tasker/daily-tasks/${id}`);
    else toast(t("task_not_available"));
  };

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={t("tasks")} />
      <PageContainer style={{ minHeight: "100%", flex: 1 }} hasFlatlist>
        <WhiteContainer style={styles.mainList}>
          <FlatList
            progressViewOffset={progressOffset}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={!data?.length && styles.hFull}
            style={styles.mainList}
            ListEmptyComponent={<EmptyList />}
            keyExtractor={(e) => e.id}
            refreshControl={
              <RefreshControl refreshing={isFetching} onRefresh={refetch} />
            }
            data={data}
            renderItem={({ item }) => (
              <Pressable
                onPress={() =>
                  handleNavigate({
                    start: item.start_time,
                    end: item.finish_time,
                    id: item.id,
                  })
                }
                style={[
                  styles.item,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <View>
                  <Typography>{item.name}</Typography>
                  <Typography type="secondary">
                    {item.start_time} - {item.finish_time}
                  </Typography>
                </View>
                <View style={styles.icons}>
                  {statusObj[item.status!]}
                  <ArrowIcon
                    color={isDark ? baseColors.white : baseColors.black}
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

export default DailyTasks;

const styles = StyleSheet.create({
  hFull: {
    height: "100%",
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 16,
  },
  icons: {
    gap: 16,
    alignItems: "center",
    flexDirection: "row",
  },
  mainList: {
    height: "100%",
    marginBottom: 50,
  },
});
