import { getFeedbackArchieveItems } from "@/api/tasker";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { yearMonthDate } from "@/utils/vars";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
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
  const { id, finish_date, start_date } = useLocalSearchParams<{
    start_date: string;
    finish_date: string;
    id: string;
    date: string;
  }>();

  const { data, isLoading, isFetching, refetch } = getFeedbackArchieveItems({
    branch_id: branch?.id!,
    enabled: !!branch?.id,
    start_date: start_date || dayjs().startOf("month").format(yearMonthDate),
    finish_date: finish_date || dayjs().format(yearMonthDate),
    id,
  });

  return (
    <PageContainer style={{ position: "relative" }} hasFlatlist>
      <Loading visible={isLoading} />
      <WhiteContainer style={{ paddingBottom: 70 }}>
        <FlatList
          showsVerticalScrollIndicator={false}
          style={styles.hFull}
          contentContainerStyle={
            !Object.keys(data?.checklists || {})?.length && styles.hFull
          }
          ListEmptyComponent={<EmptyList />}
          keyExtractor={(e, idx) => `${idx}`}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
          data={data?.checklists && Object.entries(data?.checklists)}
          renderItem={({ item: [keyDate, item] }) => (
            <>
              <View
                style={[
                  styles.dateTop,
                  {
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.baseBg,
                  },
                ]}
              >
                <Typography style={{ fontSize: 14 }}>
                  {keyDate} - {item.average_rating?.toFixed(2)}%
                </Typography>
              </View>
              {item?.checklists?.map((child) => (
                <Pressable
                  key={child.id}
                  onPress={() =>
                    router.push({
                      pathname: `/tasker/feedback/archieve/${id}/${child.id}`,
                      params: { name: child.name, date: keyDate },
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
                      <Typography>{child.name}</Typography>
                      <Typography type="secondary">{keyDate}</Typography>
                    </View>

                    <View style={styles.row}>
                      {!!child.warnings_count && (
                        <View
                          style={[
                            styles.warnBadge,
                            {
                              backgroundColor:
                                Colors[colorScheme || "light"].danger,
                            },
                          ]}
                        >
                          <Typography style={{ color: baseColors.white }}>
                            {child.warnings_count}
                          </Typography>
                        </View>
                      )}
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
                        <Typography>{child.rating?.toFixed(2)}%</Typography>
                      </View>
                    </View>
                  </View>
                </Pressable>
              ))}
            </>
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
  warnBadge: {
    borderRadius: 10,
    paddingHorizontal: 6,
    height: 24,
    justifyContent: "center",
    minWidth: 24,
    alignItems: "center",
  },
});
