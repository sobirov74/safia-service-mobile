import { getTaskerMainResults } from "@/api/tasker";
import ArrowIcon from "@/assets/icons/arrow.svg";
import ChatIcon from "@/assets/icons/chat.svg";
import DangerInfoIcon from "@/assets/icons/danger-info.svg";
import { BaseImage } from "@/components/BaseImage";
import { CircularProgress } from "@/components/CircularProgressBar";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useFocusedEffect } from "@/hooks/useFocusedEffect";
import useAuthStore from "@/store/auth";
import dayjs from "dayjs";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { branch } = useAuthStore();
  const {
    data: mainResuls,
    isLoading,
    refetch,
  } = getTaskerMainResults({
    branch_id: branch?.id!,
    tz: branch?.timezone,
    enabled: !!branch?.id,
  });

  const feedback = mainResuls?.task_types_for_feedback;

  useFocusedEffect(() => {
    refetch();
  }, []);

  if (isLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={t("audit")}
        hasBackBtn={false}
        leftChild={
          <Pressable
            style={styles.backBtn}
            onPress={() => router.navigate("/(tabs)")}
          >
            <ArrowIcon color={baseColors.primary} width={20} height={20} />
          </Pressable>
        }
      />

      <PageContainer style={{ minHeight: "100%", flex: 1 }}>
        <BaseImage
          source={"files/static/a5854a921d.png"}
          style={{ height: "30%", width: "100%", minHeight: 300 }}
        />

        <View
          style={{
            padding: 16,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            marginTop: -50,
            height: "100%",
            paddingBottom: 60,
            backgroundColor: isDark ? baseColors.black : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
            Tasker
          </Typography>

          <Typography style={{ marginTop: 8 }}>
            {t("tasker_description")}
          </Typography>

          <View
            style={{
              gap: 20,
              marginTop: 40,
              flexBasis: 1,
            }}
          >
            <Pressable
              onPress={() => router.push("/tasker/daily-tasks")}
              style={[
                styles.card,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Typography weight={Weight.bold}>{t("tasker")}</Typography>
                <Typography type={"secondary"}>
                  {t("completed_per").replace(
                    "{num}",
                    mainResuls?.daily_tasks?.completed_percentage?.toFixed(2) ||
                      "0"
                  )}
                </Typography>

                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                    },
                  ]}
                >
                  <DangerInfoIcon />
                  <Typography style={styles.badgeText}>
                    {t("time_to_complete").replace(
                      "{time}",
                      mainResuls?.daily_tasks?.checklist_finish_time || ""
                    )}
                  </Typography>
                </View>
              </View>

              <CircularProgress
                progress={
                  Number(mainResuls?.daily_tasks?.completed_percentage) / 100 ||
                  0
                }
                size={120}
                strokeWidth={12}
              />
            </Pressable>
            <Pressable
              onPress={() => router.push("/tasker/feedback/new")}
              style={[
                styles.card,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Typography weight={Weight.bold}>{t("feedback")}</Typography>
                <Typography type={"secondary"}>{t("check_results")}</Typography>

                {!!feedback?.length && (
                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor: isDark
                          ? baseColors.black800
                          : baseColors.white,
                      },
                    ]}
                  >
                    <Typography style={styles.badgeTextHuge}>
                      {feedback?.length === 1
                        ? t("kru_check_results")
                            .replace("{name}", feedback?.[0]?.name)
                            ?.replace(
                              "{date}",
                              dayjs(feedback?.[0]?.date, "YYYY-MM-DD").format(
                                "DD.MM"
                              )
                            )
                        : `${t("checking_results")}${feedback
                            ?.map((item) =>
                              dayjs(item.date, "YYYY-MM-DD").format("DD.MM")
                            )
                            .join(", ")}`}
                    </Typography>
                  </View>
                )}
              </View>

              <View
                style={[
                  styles.chatBox,
                  {
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.white,
                  },
                ]}
              >
                <ChatIcon />
              </View>
            </Pressable>

            <Pressable
              onPress={() => router.push("/tasker/rating")}
              style={[
                styles.card,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Typography weight={Weight.bold}>{t("rating")}</Typography>
                <Typography type={"secondary"}>
                  {t("lets_update_results")}
                </Typography>

                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                    },
                  ]}
                >
                  <Typography style={styles.badgeText}>
                    {t("avg_rating_num").replace(
                      "{num}",
                      `${mainResuls?.average_rating?.toFixed(2)}` || "0"
                    )}
                  </Typography>
                </View>
              </View>

              <CircularProgress
                progress={Number(mainResuls?.average_rating) / 100 || 0}
                size={120}
                strokeWidth={12}
              />
            </Pressable>
          </View>
        </View>
      </PageContainer>
    </>
  );
};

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
  backBtn: {
    transform: [{ rotate: "180deg" }],
    width: 60,
    paddingVertical: 12,
    alignItems: "flex-end",
  },
  chatBox: {
    padding: 8,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    width: 50,
    position: "relative",
    ...blockShadow,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    flex: 1,
    justifyContent: "center",
    ...blockShadow,
  },
  title: { fontSize: 16, fontWeight: "700", color: "#111" },
  sub: { marginTop: 6, color: "#9AA0A6" },
  badge: {
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  badgeText: { fontSize: 14, maxWidth: "80%" },
  badgeTextHuge: { fontSize: 14, maxWidth: "90%" },
});

export default Page;
