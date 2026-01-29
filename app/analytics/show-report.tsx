import { useReports } from "@/api/reports";
import ArrowIcon from "@/assets/icons/arrow.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { ReportType } from "@/types/reports";
import { Buffer } from "buffer";
import { useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import React, { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";
global.Buffer = global.Buffer || Buffer;

type Params = {
  report_type: ReportType;
  date: string;
  weekly?: string;
};

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  // const router = useRouter();

  const { report_type, date, weekly } = useLocalSearchParams<Params>();
  const keyReportType = report_type as keyof typeof ReportType;

  const { data, error, isLoading } = useReports({
    report_type: keyReportType,
    target_date: date,
    weekly: !!Number(weekly),
    enabled: !!report_type && !!date,
  });

  const handleShare = useCallback(async () => {
    if (!!data) await Sharing.shareAsync(data);
  }, [data]);

  return (
    <>
      {isLoading && <Loading visible />}
      <MainHeader title={t("analytics")} />
      <PageContainer hasFlatlist>
        <WhiteContainer>
          {!!data ? (
            <Pressable
              // onPress={() => handleSelect(item as ReportType)}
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
                      // blockShadow,
                      {
                        backgroundColor: isDark
                          ? baseColors.black800
                          : baseColors.white,
                      },
                    ]}
                  ></View>

                  <Typography style={{ maxWidth: 200 }}>FILE</Typography>
                </View>
                <ArrowIcon
                  color={baseColors.primary}
                  style={{ marginRight: 8 }}
                />
              </View>
            </Pressable>
          ) : (
            <EmptyList label={t("reports_not_found")} />
          )}
        </WhiteContainer>
      </PageContainer>

      <View
        style={[
          blockShadow,
          styles.bottom,
          {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <MainButton
          style={styles.navigateBtn}
          title={
            <Typography
              weight={Weight.bold}
              style={{ color: baseColors.primary }}
            >
              {t("share_or_save")}
            </Typography>
          }
          variant="tertiary"
          onPress={handleShare}
        />
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  bottom: { padding: 16, position: "absolute", bottom: 0, left: 0, right: 0 },
  navigateBtn: {
    height: 55,
    borderRadius: 16,
    borderColor: baseColors.primary,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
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
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 6,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
  },
});
