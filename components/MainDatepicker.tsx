// components/DateTimePicker.tsx
import ArrowIcon from "@/assets/icons/arrow.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import DateTimePickerRN from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import dayjs, { Dayjs } from "dayjs";
import localeData from "dayjs/plugin/localeData";
import localizedFormat from "dayjs/plugin/localizedFormat";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { Calendar, DateData } from "react-native-calendars";
import { MainButton } from "./Button";
import Typography from "./Typography";

// Extend dayjs with plugins
dayjs.extend(localizedFormat);
dayjs.extend(localeData);

type Props = {
  initial?: Date;
  onConfirm: (date: Date) => void;
  onCancel: () => void;
  mode?: "date" | "time";
  disablePassedDays?: boolean;
};

const today = dayjs().format("YYYY-MM-DD");

export const DateTimePicker: React.FC<Props> = ({
  initial = new Date(),
  onConfirm,
  mode = "date",
  disablePassedDays,
}) => {
  const { t } = useTranslation();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  // Define light and dark theme colors
  const theme = {
    light: {
      background: baseColors.white,
      text: "#111",
      border: "#EEE",
      primary: "#D4B37B",
      textOnPrimary: baseColors.white,
      headerText: "#111",
      cancelText: "#111",
      confirmText: baseColors.white,
      calendar: {
        backgroundColor: baseColors.white,
        calendarBackground: baseColors.white,
        monthTextColor: "#333",
        textSectionTitleColor: "#888",
        selectedDayBackgroundColor: "#D4B37B",
        selectedDayTextColor: baseColors.white,
        todayTextColor: "#D4B37B",
        arrowColor: "#333",
        dayTextColor: baseColors.black,
      },
    },
    dark: {
      background: baseColors.black800,
      text: baseColors.white,
      border: "#444",
      primary: baseColors.primary,
      textOnPrimary: baseColors.white,
      headerText: baseColors.white,
      cancelText: baseColors.white,
      confirmText: baseColors.white,
      calendar: {
        backgroundColor: baseColors.black800,
        calendarBackground: baseColors.black800,
        monthTextColor: baseColors.white,
        textSectionTitleColor: "#aaa",
        selectedDayBackgroundColor: baseColors.primary,
        selectedDayTextColor: baseColors.white,
        todayTextColor: baseColors.primary,
        arrowColor: baseColors.white,
        dayTextColor: baseColors.white,
      },
    },
  }[isDark ? "dark" : "light"];

  const [date, setDate] = useState<Dayjs>(dayjs(initial));
  const [showMY, setShowMY] = useState(false);
  const [calDate, setCalDate] = useState<Dayjs>(dayjs(initial));

  const [selMonth, setSelMonth] = useState<number>(date.month());
  const [selYear, setSelYear] = useState<number>(date.year());

  const localeMonths = dayjs.localeData().months();
  const currentYear = dayjs().year();
  const yearOptions = Array.from(
    { length: 100 },
    (_, i) => currentYear - 50 + i,
  );

  useEffect(() => {
    if (showMY) {
      setSelMonth(date.month());
      setSelYear(date.year());
    }
  }, [showMY]);

  const onMonthChange = (d: DateData) => setCalDate(dayjs(d.dateString));

  const onDayPress = (d: DateData) => {
    const updated = dayjs(d.dateString).hour(date.hour()).minute(date.minute());
    setDate(updated);
  };

  const onTimeChange = (_: any, selected?: Date) => {
    if (selected) {
      setDate(dayjs(selected));
      // onConfirm(selected);
    }
  };

  const handleConfirm = useCallback(
    (d: Date) => {
      const updated = showMY
        ? date.set("year", selYear).set("month", selMonth)
        : dayjs(d).hour(date.hour()).minute(date.minute());
      setShowMY(false);
      onConfirm(updated.toDate());
    },
    [showMY, date, selMonth, selYear],
  );

  return (
    <>
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.body}>
          {mode === "date" && !showMY && (
            <>
              <TouchableOpacity
                style={[
                  styles.calHeader,
                  {
                    backgroundColor: !isDark
                      ? baseColors.baseBg
                      : baseColors.textGray,
                  },
                ]}
                onPress={() => setShowMY(true)}
              >
                <Typography style={styles.calHeaderText}>
                  {dayjs(date).format("MMMM YYYY")}
                </Typography>
                <ArrowIcon
                  color={baseColors.primary}
                  style={{ transform: [{ rotate: "90deg" }], height: 15 }}
                />
              </TouchableOpacity>

              <Calendar
                current={calDate.format("YYYY-MM-DD")}
                onDayPress={onDayPress}
                disableAllTouchEventsForDisabledDays
                minDate={disablePassedDays ? today : undefined}
                onMonthChange={onMonthChange}
                markedDates={{
                  [date.format("YYYY-MM-DD")]: { selected: true },
                }}
                theme={theme.calendar}
              />
            </>
          )}

          {mode === "date" && showMY && (
            <View style={styles.myPicker}>
              <Picker
                selectedValue={selMonth}
                style={styles.picker}
                onValueChange={(m) => setSelMonth(m)}
                itemStyle={{ color: theme.text }}
              >
                {localeMonths.map((m, i) => (
                  <Picker.Item key={i} label={m} value={i} color={theme.text} />
                ))}
              </Picker>

              <Picker
                selectedValue={selYear}
                style={styles.picker}
                onValueChange={(y) => setSelYear(y)}
                itemStyle={{ color: theme.text }}
              >
                {yearOptions.map((y) => (
                  <Picker.Item
                    key={y}
                    label={`${y}`}
                    value={y}
                    color={theme.text}
                  />
                ))}
              </Picker>
            </View>
          )}

          {mode === "time" && (
            <DateTimePickerRN
              value={date.toDate()}
              mode="time"
              display={Platform.OS === "ios" ? "spinner" : "clock"}
              onChange={onTimeChange}
              style={styles.timePicker}
              themeVariant={isDark ? "dark" : "light"}
            />
          )}
        </View>
      </View>
      <View
        style={[
          blockShadow,
          {
            padding: 16,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
          },
        ]}
      >
        <MainButton
          size="large"
          title={t("approve")}
          onPress={() => handleConfirm(date.toDate())}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 100,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    justifyContent: "center",
  },

  body: { flex: 1, width: "100%" },
  calHeader: {
    alignSelf: "center",
    marginBottom: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  calHeaderText: { fontSize: 16, fontWeight: "600" },

  myPicker: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  picker: { width: "45%", height: 180 },
  myApplyBtn: {
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  myApplyText: { fontWeight: 700 },

  timePicker: { flex: 1, alignSelf: "center" },

  confirmBtn: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  confirmText: { fontSize: 16, fontWeight: 700 },
});
