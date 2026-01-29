import ArrowIcon from "@/assets/icons/arrow.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { Picker } from "@react-native-picker/picker";
import dayjs, { Dayjs } from "dayjs";
import localeData from "dayjs/plugin/localeData";
import localizedFormat from "dayjs/plugin/localizedFormat";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { Calendar, DateData } from "react-native-calendars";
import { MarkedDates } from "react-native-calendars/src/types";
import { MainButton } from "./Button";
import Typography from "./Typography";

// dayjs plugins
dayjs.extend(localizedFormat);
dayjs.extend(localeData);

export type DateRange = {
  startDate: Date;
  endDate: Date;
};

type Props = {
  initialStart?: Date;
  initialEnd?: Date;
  minDate?: Date;
  maxDate?: Date;
  onConfirm: (range: DateRange) => void;
  onCancel?: () => void; // optional if you show a cancel elsewhere
};

export const DateRangePicker: React.FC<Props> = ({
  initialStart,
  initialEnd,
  minDate,
  maxDate,
  onConfirm,
}) => {
  const { t } = useTranslation();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  // theme aligned with your DateTimePicker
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

  const today = dayjs();

  // internal state
  const [showMY, setShowMY] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState<Dayjs>(
    dayjs(initialStart ?? today)
  );

  const [start, setStart] = useState<Dayjs | null>(
    initialStart ? dayjs(initialStart) : null
  );
  const [end, setEnd] = useState<Dayjs | null>(
    initialEnd ? dayjs(initialEnd) : null
  );

  // Month/Year pickers
  const localeMonths = dayjs.localeData().months();
  const currentYear = dayjs().year();
  const yearOptions = Array.from(
    { length: 100 },
    (_, i) => currentYear - 50 + i
  );

  const [selMonth, setSelMonth] = useState<number>(visibleMonth.month());
  const [selYear, setSelYear] = useState<number>(visibleMonth.year());

  useEffect(() => {
    if (showMY) {
      setSelMonth(visibleMonth.month());
      setSelYear(visibleMonth.year());
    }
  }, [showMY, visibleMonth]);

  const minStr = minDate ? dayjs(minDate).format("YYYY-MM-DD") : undefined;
  const maxStr = maxDate ? dayjs(maxDate).format("YYYY-MM-DD") : undefined;

  // build range marking for react-native-calendars (period)
  const markedDates: MarkedDates = useMemo(() => {
    if (!start && !end) return {};
    const startStr = start?.format("YYYY-MM-DD");

    // Single day selected (start only or same day range)
    if (start && (!end || start.isSame(end, "day"))) {
      return {
        [startStr!]: {
          startingDay: true,
          endingDay: true,
          color: theme.calendar.selectedDayBackgroundColor,
          textColor: theme.calendar.selectedDayTextColor,
        },
      };
    }

    if (start && end && start.isAfter(end)) {
      // swap just in case
      const s = end;
      const e = start;
      const obj: MarkedDates = {};
      let cur = s.startOf("day");
      while (cur.isSame(e, "day") || cur.isBefore(e, "day")) {
        const key = cur.format("YYYY-MM-DD");
        obj[key] = {
          ...(cur.isSame(s, "day") ? { startingDay: true } : {}),
          ...(cur.isSame(e, "day") ? { endingDay: true } : {}),
          color: theme.calendar.selectedDayBackgroundColor,
          textColor: theme.calendar.selectedDayTextColor,
        };
        cur = cur.add(1, "day");
      }
      return obj;
    }

    if (start && end) {
      const obj: MarkedDates = {};
      let cur = start.startOf("day");
      while (cur.isSame(end, "day") || cur.isBefore(end, "day")) {
        const key = cur.format("YYYY-MM-DD");
        obj[key] = {
          ...(cur.isSame(start, "day") ? { startingDay: true } : {}),
          ...(cur.isSame(end, "day") ? { endingDay: true } : {}),
          color: theme.calendar.selectedDayBackgroundColor,
          textColor: theme.calendar.selectedDayTextColor,
        };
        cur = cur.add(1, "day");
      }
      return obj;
    }

    return {};
  }, [start, end, theme.calendar]);

  const onMonthChange = (d: DateData) => setVisibleMonth(dayjs(d.dateString));

  const onDayPress = (d: DateData) => {
    const pressed = dayjs(d.dateString);
    // if no start chosen OR both chosen → start over from pressed
    if (!start || (start && end)) {
      setStart(pressed);
      setEnd(null);
      return;
    }

    // if only start is chosen
    if (start && !end) {
      if (pressed.isBefore(start, "day")) {
        // user tapped earlier date → treat as new start
        setStart(pressed);
      } else if (pressed.isSame(start, "day")) {
        // same day → single-day range
        setEnd(pressed);
      } else {
        // later date → finalize range
        setEnd(pressed);
      }
      return;
    }
  };

  const handleApplyMY = () => {
    setVisibleMonth(dayjs().year(selYear).month(selMonth).date(1));
    setShowMY(false);
  };

  const handleConfirm = useCallback(() => {
    if (!start) return; // nothing selected
    const s = start.toDate();
    const e = (end ?? start).toDate();
    onConfirm({ startDate: s, endDate: e });
  }, [start, end, onConfirm]);

  const canConfirm = !!start; // end is optional → single day allowed

  return (
    <>
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.body}>
          {!showMY && (
            <>
              {/* Month/Year pill */}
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
                  {visibleMonth.format("MMMM YYYY")}
                </Typography>
                <ArrowIcon
                  color={baseColors.primary}
                  style={{ transform: [{ rotate: "90deg" }], height: 15 }}
                />
              </TouchableOpacity>

              <Calendar
                current={visibleMonth.format("YYYY-MM-DD")}
                onDayPress={onDayPress}
                onMonthChange={onMonthChange}
                markingType="period"
                markedDates={markedDates}
                minDate={minStr}
                maxDate={maxStr}
                theme={theme.calendar}
                enableSwipeMonths
              />
            </>
          )}

          {showMY && (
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

          {showMY && (
            <TouchableOpacity
              onPress={handleApplyMY}
              style={[styles.myApplyBtn, { backgroundColor: theme.primary }]}
            >
              <Typography
                style={[styles.myApplyText, { color: theme.textOnPrimary }]}
              >
                {t("apply") ?? "Apply"}
              </Typography>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Footer actions */}
      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          ...blockShadow,
        }}
      >
        <MainButton
          size="large"
          title={t("approve") ?? "Approve"}
          disabled={!canConfirm}
          onPress={handleConfirm}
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
    alignSelf: "center",
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  myApplyText: { fontWeight: "700" },

  confirmText: { fontSize: 16, fontWeight: "700" },
});
