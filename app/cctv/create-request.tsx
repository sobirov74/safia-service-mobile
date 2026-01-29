import { getDepartment } from "@/api/departments";
import CalendarIcon from "@/assets/icons/calendar.svg";
import CallingIcon from "@/assets/icons/calling.svg";
import ClockIcon from "@/assets/icons/clock.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { MainImagePicker } from "@/components/ImagePicker";
import Loading from "@/components/Loader";
import { DateTimePicker } from "@/components/MainDatepicker";
import MainInput from "@/components/MainInput";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs, { Dayjs } from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, View } from "react-native";

enum DatepickerType {
  start = "start",
  end = "end",
}

enum DatepickerMode {
  time = "time",
  date = "date",
}

const Page = () => {
  const { t } = useTranslation();
  const commentRef = useRef<any>(null);
  const commentVal = useRef("");
  const phoneRef = useRef<any>(null);
  const phoneVal = useRef("");
  const router = useRouter();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [mode, setMode] = useState(DatepickerMode.date);
  const [currentModal, setCurrentModal] = useState<DatepickerType>();
  const [startTime, setStartTime] = useState<Dayjs>();
  const [finishTime, setFinishTime] = useState<Dayjs>();
  const [uploaded_files, setUploadedFiles] = useState<string[]>([]);

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isLoading: deptLoading } = getDepartment({ id });

  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback((modal: DatepickerType) => {
    setCurrentModal(modal);
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleConfirm = (date: Date) => {
    if (mode === DatepickerMode.date) setMode(DatepickerMode.time);
    else {
      if (currentModal === DatepickerType.start) setStartTime(dayjs(date));
      if (currentModal === DatepickerType.end) setFinishTime(dayjs(date));
      sheetRef.current?.close();
      setMode(DatepickerMode.date);
    }

    // if(mode === DatepickerMode.endDate || mode === DatepickerMode.startDate)
  };

  const handleRequest = () => {
    if (!phoneVal.current) phoneRef.current?.focus();
    else if (!commentVal.current) commentRef.current?.focus();
    else
      router.push({
        pathname: "/cctv/preview",
        params: {
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          country_id: branch?.country_id,
          description: commentVal.current,
          extra_phone: phoneVal.current,
          start_time: startTime?.toISOString(),
          finish_time: finishTime?.toISOString(),
          files: JSON.stringify(uploaded_files),
        },
      });
  };

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("describe_event")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current]);

  const renderPhone = useMemo(() => {
    return (
      <MainInput
        maxLength={12}
        keyboardType="numeric"
        inputMode="numeric"
        label={t("input_phone_for_call")}
        placeholder={t("input")}
        forwardedRef={phoneRef}
        onChangeText={(e) => (phoneVal.current = e)}
      />
    );
  }, [phoneVal.current]);

  const renderDatepicker = useMemo(() => {
    return (
      <DateTimePicker
        onCancel={handleCloseModal}
        onConfirm={handleConfirm}
        mode={mode}
      />
    );
  }, [mode]);

  if (deptLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            style={[
              styles.middleBlock,
              blockShadow,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
            ]}
            onPress={() =>
              Linking.openURL(`tel:${data?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`)
              )
            }
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer>
        <WhiteContainer>{renderPhone}</WhiteContainer>

        <WhiteContainer>{renderComment}</WhiteContainer>
        <WhiteContainer>
          <Typography weight={Weight.bold}>
            {t("select_date_events")}
          </Typography>

          <Pressable
            onPress={() => handlePresentModalPress(DatepickerType.start)}
            style={[
              styles.dateItem,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <View>
              <Typography type="secondary">{t("start")}</Typography>
              {startTime && (
                <Typography>{startTime?.format("DD.MM.YY / HH:mm")}</Typography>
              )}
            </View>

            <View
              style={[
                styles.dateIcon,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                },
                blockShadow,
              ]}
            >
              <ClockIcon color={isDark ? baseColors.white : baseColors.black} />
              <View
                style={{
                  width: 1,
                  height: "100%",
                  backgroundColor: isDark ? "#414141" : "#EFEEEA",
                }}
              />
              <CalendarIcon
                color={isDark ? baseColors.white : baseColors.black}
              />
            </View>
          </Pressable>

          <Pressable
            onPress={() => handlePresentModalPress(DatepickerType.end)}
            style={[
              styles.dateItem,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <View>
              <Typography type="secondary">{t("end")}</Typography>
              {finishTime && (
                <Typography>
                  {finishTime?.format("DD.MM.YY / HH:mm")}
                </Typography>
              )}
            </View>

            <View
              style={[
                styles.dateIcon,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                },
                blockShadow,
              ]}
            >
              <ClockIcon color={isDark ? baseColors.white : baseColors.black} />
              <View
                style={{
                  width: 1,
                  height: "100%",
                  backgroundColor: isDark ? "#414141" : "#EFEEEA",
                }}
              />
              <CalendarIcon
                color={isDark ? baseColors.white : baseColors.black}
              />
            </View>
          </Pressable>
        </WhiteContainer>

        <WhiteContainer>
          <MainImagePicker onChange={(e) => setUploadedFiles(e)} />
        </WhiteContainer>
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

      <MyBottomSheet snapPoints={["100%", "100%"]} sheetRef={sheetRef}>
        <BottomSheetHeader label={""} onClose={handleCloseModal} />

        {renderDatepicker}
      </MyBottomSheet>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  dateIcon: {
    borderRadius: 16,
    padding: 4,
    height: 40,
    flexDirection: "row",
    width: 105,
    alignItems: "center",
    justifyContent: "space-evenly",
  },
  dateItem: {
    height: 50,
    borderRadius: 20,
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 12,
    paddingRight: 4,
    flexDirection: "row",
    marginTop: 8,
  },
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
});
