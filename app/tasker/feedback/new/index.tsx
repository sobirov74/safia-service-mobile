import { getFeedbackNew } from "@/api/tasker";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import dayjs from "dayjs";
import { Href, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

export default function FeedbackNew() {
  const { t } = useTranslation();
  const { branch } = useAuthStore();

  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { data, isLoading, isFetching, refetch } = getFeedbackNew({
    branch_id: branch?.id!,
    tz: branch?.timezone,
    enabled: !!branch?.id,
  });

  return (
    <PageContainer style={{ position: "relative" }} hasFlatlist>
      <Loading visible={isLoading} />
      <WhiteContainer style={{ paddingBottom: 70 }}>
        <FlatList
          showsVerticalScrollIndicator={false}
          style={styles.hFull}
          contentContainerStyle={!data?.task_types?.length && styles.hFull}
          ListEmptyComponent={<EmptyList />}
          keyExtractor={(e) => e.id}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
          data={data?.task_types}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: `/tasker/feedback/new/${item.id}` as Href,
                  params: { name: item.name, date: item?.date },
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
                <Typography weight={Weight.bold} style={styles.text}>
                  {item?.name} - {item?.date}
                </Typography>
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
                  <Typography>{item?.rating?.toFixed(2)}%</Typography>
                </View>
              </View>
              <View
                style={{
                  borderBottomColor: Colors[colorScheme || "light"].border,
                  borderBottomWidth: 1,
                  marginVertical: 16,
                }}
              />

              <View style={styles.row}>
                <Typography type="secondary">
                  {t("deadline")}:{" "}
                  {dayjs(item.feedback_deadline).format("DD.MM.YY")}
                </Typography>
                <View
                  style={[
                    styles.percentBig,
                    {
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                    },
                  ]}
                >
                  <Typography>{t("give_feedback")}</Typography>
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
  text: { flex: 1 },
  item: {
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  hFull: { height: "100%" },
  row: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  percent: {
    borderRadius: 10,
    padding: 5,
  },
  percentBig: {
    borderRadius: 14,
    padding: 10,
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
