import { getHrTimeSlots, hrRequestMutation } from "@/api/hr-registration";
import CallingIcon from "@/assets/icons/calling.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { HrTimeSlotsRes } from "@/types/hr-registration";
import toast from "@/utils/toast";
import { yearMonthDate } from "@/utils/vars";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

type SearchParams = {
  branch_id: string;
  branch_name: string;
  client_name: string;
  position_id: string;
};

type DateObj = { [k: string]: HrTimeSlotsRes };

function getMondayToFriday() {
  const today = dayjs();
  const dayOfWeek = today.day(); // 0 (Sun) → 6 (Sat)
  const backToMonday = (dayOfWeek + 6) % 7;

  const monday = today.subtract(backToMonday, "day");

  return Array.from({ length: 5 }, (_, i) => monday.add(i, "day"));
}

function getTwoWeeksMondayToFriday(): string[] {
  const today = dayjs();
  // day(): 0=Sun … 6=Sat → shift so Mon=0…Sun=6
  const backToMonday = (today.day() + 6) % 7;
  const firstMonday = today.subtract(backToMonday, "day");

  const dates: string[] = [];
  // For each of the two weeks…
  for (let week = 0; week < 2; week++) {
    // …and each weekday Mon(0)→Fri(4)…
    for (let i = 0; i < 5; i++) {
      dates.push(firstMonday.add(week * 7 + i, "day").format(yearMonthDate));
    }
  }
  return dates;
}

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [selectedDate, setSelectedDate] = useState<string>();
  const [selectedTime, setSelectedTime] = useState<string>();

  const weekdays = getMondayToFriday().map((d) => d.format("dd"));

  const { branch_id, branch_name, client_name, position_id } =
    useLocalSearchParams<SearchParams>();

  const {
    data: timeSlots,
    isLoading: timeLoading,
    refetch,
  } = getHrTimeSlots({});
  const { mutate, isPending } = hrRequestMutation();

  const days = useMemo(() => {
    if (timeSlots?.length) {
      const byDate = timeSlots.reduce((map: DateObj, item) => {
        map[item.work_day] = item;
        return map;
      }, {});

      return { dateObj: byDate, days: getTwoWeeksMondayToFriday() };
    }
  }, [timeSlots]);

  const handleSelectDate = (item: string) => {
    setSelectedTime(undefined);
    setSelectedDate(item);
  };

  const handleSelectTime = (item: { time: string; amount: number }) => {
    if (!item.amount) toast(t("time_not_available"));
    else setSelectedTime(item.time);
  };

  const handleRequest = () => {
    if (!!selectedDate && !!selectedTime) {
      const meet_time = dayjs(
        `${selectedDate} ${selectedTime}`,
        "YYYY-MM-DD HH:mm:ss"
      )?.toISOString();

      mutate(
        {
          branch_id,
          branch_name,
          meet_time,
          position_id,
          client_name,
        },
        {
          onSuccess: (data) => {
            router.replace({
              pathname: "/hr-registration/success",
              params: {
                request_num: data.request_num,
                meet_time: data.meet_time,
              },
            });
            refetch();
          },
          onError: (e) => toast(e.message),
        }
      );
    } else {
      toast(t("select_all_data"));
    }
  };

  return (
    <>
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <Loading visible={timeLoading || isPending} />
      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold}>
            {t("select_day_registering")}
          </Typography>

          <View style={{ width: "100%", marginTop: 20 }}>
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                marginBottom: 16,
                gap: 12,
              }}
            >
              {weekdays.map((item) => (
                <Typography style={{ flex: 1, textAlign: "center" }} key={item}>
                  {item}
                </Typography>
              ))}
            </View>
            <View style={styles.dayItems}>
              {days?.days?.map((item) => (
                <Pressable
                  onPress={() => handleSelectDate(item)}
                  key={item}
                  style={[
                    styles.dateItem,
                    selectedDate === item && {
                      borderColor: baseColors.primary,
                      borderWidth: 1,
                      backgroundColor: isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                    },
                  ]}
                >
                  <Typography
                    style={{
                      textAlign: "center",
                      ...(item === dayjs().format(yearMonthDate) && {
                        color: baseColors.primary,
                      }),
                    }}
                  >
                    {dayjs(item).format("DD.MM")}
                  </Typography>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold}>{t("available_time")}</Typography>

          <View style={styles.times}>
            {selectedDate &&
              days?.dateObj[selectedDate]?.free_slots?.map((item) => (
                <Pressable
                  onPress={() => handleSelectTime(item)}
                  key={item.time}
                  style={[
                    styles.timeItem,
                    {
                      backgroundColor: isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                    },
                    !item.amount && { opacity: 0.5 },
                    selectedTime === item.time && {
                      borderColor: baseColors.primary,
                      borderWidth: 1,
                    },
                  ]}
                >
                  <Typography
                    type={selectedTime === item.time ? "base" : "secondary"}
                  >
                    {item.time.slice(0, 5)}
                  </Typography>
                </Pressable>
              ))}
          </View>
        </View>
      </PageContainer>

      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          ...blockShadow,
        }}
      >
        <MainButton size="large" title={t("to_next")} onPress={handleRequest} />
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  middleBlock: {
    padding: 8,
    borderRadius: 16,

    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
  input: {
    position: "absolute",
    inset: 0,
    zIndex: 3,
    paddingVertical: 8,
    paddingLeft: 48,
    paddingRight: 12,
    borderRadius: 20,
    width: "100%",
  },
  categoryItem: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    width: "100%",
    borderBottomWidth: 1,
  },
  categorySelect: {
    paddingHorizontal: 16,
    paddingVertical: 12,

    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    borderRadius: 20,
  },
  dateItem: {
    width: `${100 / 5}%`, // exactly one-seventh of the row
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 16,
  },
  timeItem: {
    width: `${100 / 3.4}%`, // exactly one-seventh of the row
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 16,
  },
  dayItems: {
    width: "100%",
    flexDirection: "row",
    marginBottom: 16,
    flex: 7,
    flexWrap: "wrap",
  },
  times: {
    width: "100%",
    flexDirection: "row",
    marginBottom: 16,
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 8,
  },
});
