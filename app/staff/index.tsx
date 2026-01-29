import { getMe } from "@/api/me";
import { staffRateMutation, useStaffCheckOrder } from "@/api/staff";
import ArrowIcon from "@/assets/icons/arrow.svg";
import DayIcon from "@/assets/icons/day-calendar.svg";
import InfoIcon from "@/assets/icons/info.svg";
import StarIcon from "@/assets/icons/start-empty.svg";
import SuccessIcon from "@/assets/icons/tick-success.svg";
import WeekIcon from "@/assets/icons/week-calendar.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import MainTextArea from "@/components/MainTextArea";
import MyBottomSheet from "@/components/MyBottomSheet";
import RateComponent from "@/components/Rate";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { BaseError } from "@/types/base";
import toast from "@/utils/toast";
import { yearMonthDate } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import { useRouter } from "expo-router";
import React, { useCallback, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

const tomorrow = dayjs().add(1, "day").format(yearMonthDate);

const day = new Date().getDay();
const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const commentRef = useRef<any>(null);
  const commentVal = useRef("");
  const rateVal = useRef("");
  const isDark = colorScheme === "dark";
  const { data: me } = getMe({});
  const { branch } = useAuthStore();

  const { data: staffCheck, error } = useStaffCheckOrder({
    branch_id: branch?.id!,
    delivery_date: tomorrow,
    enabled: !!branch?.id,
  });

  const { mutate, isPending } = staffRateMutation();

  const company = useMemo(() => {
    if (!branch?.company_id && !!me?.branches.length)
      return me?.branches?.find((item) => item.branch?.id === branch?.id)
        ?.branch?.company;
  }, [branch?.company_id, me?.branches]);

  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleRate = () => {
    const body = {
      supplier_id: branch?.company_id! || company?.id!,
      supplier_name: branch?.company_name! || company?.name!,
      branch_id: branch?.id!,
      branch_name: branch?.name!,
      rating: Number(rateVal.current),
      comment: commentVal.current,
    };
    mutate(body, {
      onSuccess: () => {
        toast(t("successfully_sent"));
        handleCloseModal();
      },
      onError: (e: BaseError) => {
        toast(e.response?.data?.detail || e.message);
      },
    });
  };

  const renderComment = useMemo(() => {
    return (
      <>
        <MainTextArea
          label={t("comments")}
          placeholder={t("input")}
          forwardedRef={commentRef}
          style={{ height: 120, paddingVertical: 12 }}
          onChangeText={(e) => (commentVal.current = e)}
        />
      </>
    );
  }, [commentVal.current]);

  return (
    <>
      <MainHeader title={t("meal")} />

      <MyBottomSheet sheetRef={sheetRef} snapPoints={["90%", "90%"]}>
        <BottomSheetHeader label={t("leave_rate")} onClose={handleCloseModal} />

        <WhiteContainer>
          <RateComponent
            max={5}
            onRate={(e) => (rateVal.current = e.toString())}
          />

          {renderComment}
        </WhiteContainer>

        <View
          style={[
            blockShadow,
            styles.bottomBtn,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <MainButton
            loading={isPending}
            size="large"
            title={t("create_order")}
            onPress={handleRate}
          />
        </View>
      </MyBottomSheet>

      <PageContainer style={{ minHeight: "100%", flex: 1 }}>
        <View
          style={[
            styles.top,
            {
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            },
          ]}
        >
          <Typography
            weight={Weight.bold}
            style={{ fontSize: 20, textAlign: "center" }}
          >
            {t("order_type")}
          </Typography>

          <View style={styles.box}>
            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/staff/daily",
                  params: { weekday: day, date: tomorrow },
                })
              }
              style={[
                styles.training,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View
                style={[
                  styles.icon,
                  blockShadow,
                  {
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.white,
                  },
                ]}
              >
                <DayIcon />
              </View>
              <View style={styles.title}>
                <Typography style={{ textAlign: "center", fontSize: 14 }}>
                  {t("order_for_day")}
                </Typography>
                {!!staffCheck?.exists && <SuccessIcon />}
              </View>
            </Pressable>

            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/staff/weekly",
                })
              }
              style={[
                styles.training,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <View
                style={[
                  styles.icon,
                  blockShadow,
                  {
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.white,
                  },
                ]}
              >
                <WeekIcon />
              </View>

              <Typography
                style={{ marginTop: 30, textAlign: "center", fontSize: 14 }}
              >
                {t("order_for_week")}
              </Typography>
            </Pressable>
          </View>

          <Pressable
            onPress={handlePresentModalPress}
            style={[
              styles.pressable,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                flex: 1,
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                  // justifyContent: "space-between",
                }}
              >
                <View
                  style={[
                    styles.info,
                    blockShadow,
                    {
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                    },
                  ]}
                >
                  <StarIcon />
                </View>

                <Typography style={{ maxWidth: 200 }}>
                  {t("leave_rate")}
                </Typography>
              </View>
              <ArrowIcon color={baseColors.primary} />
            </View>
          </Pressable>

          <Pressable
            onPress={() =>
              router.push({
                pathname: "/instructions",
                params: { department: "Еда для персонала" },
              })
            }
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              ...styles.pressable,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                flex: 1,
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <View
                  style={[
                    blockShadow,
                    styles.info,
                    {
                      padding: 8,
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                    },
                  ]}
                >
                  <InfoIcon />
                </View>

                <Typography style={{ maxWidth: 200 }}>{t("info")}</Typography>
              </View>
              <ArrowIcon color={baseColors.primary} />
            </View>
          </Pressable>
        </View>
      </PageContainer>
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 30,
    gap: 8,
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
  bottomBtn: {
    padding: 16,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  top: {
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: 10,
    height: "100%",
    paddingBottom: 60,
  },
  box: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
    flexBasis: 1,
  },
  training: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    height: 50,
    width: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 16,
  },
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
  },
  info: {
    padding: 8,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
  },
});

export default Page;
