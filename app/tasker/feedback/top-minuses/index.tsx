import { getFeedbackTopMinuses } from "@/api/tasker";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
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

export default function FeedbackTopMinuses() {
  const { t } = useTranslation();
  const { branch } = useAuthStore();
  const {
    start_date = dayjs().startOf("month").format(yearMonthDate),
    finish_date = dayjs().format(yearMonthDate),
  } = useLocalSearchParams<{
    start_date: string;
    finish_date: string;
  }>();

  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { data, isLoading, isFetching, refetch } = getFeedbackTopMinuses({
    branch_id: branch?.id!,
    enabled: !!branch?.id,
    start_date,
    finish_date,
  });

  return (
    <PageContainer style={{ position: "relative" }} hasFlatlist>
      <Loading visible={isLoading} />
      <WhiteContainer style={{ paddingBottom: 70 }}>
        <FlatList
          showsVerticalScrollIndicator={false}
          style={styles.hFull}
          contentContainerStyle={!data?.length && styles.hFull}
          ListEmptyComponent={<EmptyList />}
          keyExtractor={(e) => e.id}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
          data={data}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: `/tasker/feedback/top-minuses/${item.id}`,
                  params: { name: item.name, start_date, finish_date },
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
                  <Typography>{item.count}</Typography>
                </View>
              </View>
            </Pressable>
          )}
        />
      </WhiteContainer>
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
