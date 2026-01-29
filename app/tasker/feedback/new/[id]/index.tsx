import { getFeedbackNewRatings } from "@/api/tasker";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useFocusedEffect } from "@/hooks/useFocusedEffect";
import useAuthStore from "@/store/auth";
import { Href, useLocalSearchParams, useRouter } from "expo-router";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

export default function Page() {
  const { branch } = useAuthStore();

  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { id, date } = useLocalSearchParams<{
    start_date: string;
    finish_date: string;
    id: string;
    date: string;
  }>();

  const { data, isLoading, isFetching, refetch, error } = getFeedbackNewRatings(
    {
      branch_id: branch?.id!,
      enabled: !!branch?.id && !!date,
      created_at: date,
      type_id: id,
    }
  );
  useFocusedEffect(() => {
    refetch();
  }, []);

  return (
    <PageContainer style={{ position: "relative" }} hasFlatlist>
      <Loading visible={isLoading} />
      <WhiteContainer style={{ paddingBottom: 70 }}>
        <View
          style={[
            styles.dateTop,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.baseBg,
            },
          ]}
        >
          <Typography style={{ fontSize: 14 }}>
            {date} - {data?.average_rating?.toFixed(2)}%
          </Typography>
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          style={styles.hFull}
          contentContainerStyle={!data?.checklists?.length && styles.hFull}
          ListEmptyComponent={<EmptyList />}
          keyExtractor={(e, idx) => `${idx}`}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
          data={data?.checklists}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname:
                    `/tasker/feedback/new/${id}/${item.checklist_id}` as Href,
                  params: { name: item.checklist_name, date },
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
                <View style={{ flex: 1 }}>
                  <Typography>{item.checklist_name}</Typography>
                  <Typography type="secondary">{date}</Typography>
                </View>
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
  dateTop: {
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginBottom: 12,
    alignSelf: "center",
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
