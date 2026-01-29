import { useBookingRooms, useBookingTimes } from "@/api/booking";
import ArrowIcon from "@/assets/icons/arrow.svg";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors } from "@/constants/Colors";
import { yearMonthDate } from "@/utils/vars";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

type TimeSlots = {
  start: string;
  end: string;
};

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [selectedRoom, setSelectedRoom] = useState<string>();
  const [selectedTime, setSelectedTime] = useState<[string, string]>();
  const [selectedDate, setSelectedDate] = useState<string>(
    dayjs().format(yearMonthDate)
  );

  const { department, name } = useLocalSearchParams<{
    department: string;
    name: string;
  }>();

  const { data: rooms, isLoading } = useBookingRooms({
    id: department,
    enabled: !!department,
  });

  const { data: times, isLoading: timesLoading } = useBookingTimes({
    id: selectedRoom!,
    schedule_date: selectedDate,
    enabled: !!selectedDate && !!selectedRoom,
  });

  const handleSelectRoom = (room_id: string) => {
    setSelectedRoom(room_id);
  };

  const handleSelectTime = ({ start, end }: TimeSlots) => {};

  const renderRooms = useMemo(() => {
    return (
      <FlatList
        data={rooms}
        keyExtractor={(e) => e.id}
        showsVerticalScrollIndicator={false}
        style={{ height: "50%" }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleSelectRoom(item.id)}
            style={[
              styles.categoryItem,
              {
                borderBottomColor: !isDark
                  ? baseColors.baseBg
                  : baseColors.black600,
              },
            ]}
          >
            <Typography>{item.name}</Typography>
            <ArrowIcon />
          </Pressable>
        )}
      />
    );
  }, [rooms]);

  const renderTimes = useMemo(() => {
    return (
      <FlatList
        data={times?.time_slots}
        keyExtractor={(_, idx) => `${idx}`}
        showsVerticalScrollIndicator={false}
        style={{ height: "50%" }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              handleSelectTime({ start: item.start_time, end: item.end_time })
            }
            style={[
              styles.categoryItem,
              {
                borderBottomColor: !isDark
                  ? baseColors.baseBg
                  : baseColors.black600,
              },
            ]}
          >
            <View>
              <Typography weight={Weight.bold}>
                {item.start_time} - {item.end_time}
              </Typography>

              {!item.is_available && !!item.reservation?.id && (
                <>
                  <Typography style={{ fontSize: 12 }}>
                    {item.reservation?.user_name}
                  </Typography>
                  <Typography style={{ fontSize: 12 }}>
                    {item.reservation?.comment}
                  </Typography>
                </>
              )}
            </View>

            {/* <Typography>{}</Typography> */}
          </Pressable>
        )}
      />
    );
  }, [times]);

  return (
    <>
      {isLoading && <Loading visible />}
      <MainHeader title={t("booking")} />

      <PageContainer hasFlatlist>
        <WhiteContainer>
          <Typography weight={Weight.bold}>{t("selected_location")}</Typography>

          <View
            style={[
              styles.categoryItem,
              {
                borderBottomColor: !isDark
                  ? baseColors.baseBg
                  : baseColors.black600,
              },
            ]}
          >
            <Typography>{name}</Typography>
          </View>
        </WhiteContainer>

        <WhiteContainer style={{ marginTop: 16 }}>
          <Typography weight={Weight.bold}>{t("select_room")}</Typography>

          {renderRooms}
        </WhiteContainer>

        <WhiteContainer style={{ marginTop: 16 }}>
          <Typography weight={Weight.bold}>{t("select_day")}</Typography>

          {/* {renderRooms} */}
        </WhiteContainer>

        <WhiteContainer style={{ marginTop: 16 }}>
          <Typography weight={Weight.bold}>{t("select_time")}</Typography>

          {renderTimes}
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  categoryItem: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    width: "100%",
    borderBottomWidth: 1,
  },
});
