import { getFeedbackArchieves } from "@/api/tasker";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { yearMonthDate } from "@/utils/vars";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

export default function FeedbackArchieve() {
  const { t } = useTranslation();
  const { branch } = useAuthStore();

  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { start_date, finish_date } = useLocalSearchParams<{
    start_date: string;
    finish_date: string;
  }>();

  const { data, isLoading, isFetching, refetch } = getFeedbackArchieves({
    branch_id: branch?.id!,
    enabled: !!branch?.id,
    start_date: start_date || dayjs().startOf("month").format(yearMonthDate),
    finish_date: finish_date || dayjs().format(yearMonthDate),
  });

  return (
    <PageContainer style={{ position: "relative" }} hasFlatlist>
      <Loading visible={isLoading} />
      <WhiteContainer style={{ paddingBottom: 150 }}>
        <FlatList
          showsVerticalScrollIndicator
          contentContainerStyle={!data?.task_types?.length && styles.hFull}
          ListEmptyComponent={<EmptyList />}
          style={styles.hFull}
          keyExtractor={(e) => e.id}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
          data={data?.task_types}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: `/tasker/feedback/archieve/${item.id}` as any,
                  params: { name: item.name, id: item.id },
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
              <View style={styles.row}>
                <Typography style={styles.text}>{item.name}</Typography>
                <View
                  style={[
                    styles.percent,
                    {
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                    },
                  ]}
                >
                  <Typography>{item.rating?.toFixed(2)}%</Typography>
                </View>
              </View>
            </Pressable>
          )}
        />
      </WhiteContainer>
      <View
        style={[
          styles.bottom,
          {
            backgroundColor: isDark ? baseColors.black : baseColors.white,
          },
        ]}
      >
        <View
          style={[
            styles.item,
            {
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            },
          ]}
        >
          <View style={styles.row}>
            <Typography weight={Weight.bold}>{t("total_rating")}:</Typography>
            <View
              style={[
                styles.percent,
                {
                  backgroundColor: baseColors.primary,
                },
              ]}
            >
              <Typography style={{ color: baseColors.white }}>
                {data?.average_rating?.toFixed(2)}%
              </Typography>
            </View>
          </View>
        </View>
      </View>
    </PageContainer>
  );
}

const styles = StyleSheet.create({
  item: {
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  hFull: { height: "100%" },
  text: { flex: 1 },
  row: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  percent: {
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 12,
  },

  bottom: {
    padding: 16,
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    ...blockShadow,
  },
});
