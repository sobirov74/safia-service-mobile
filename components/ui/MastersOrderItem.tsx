import InfoIcon from "@/assets/icons/danger-info.svg";
import MoreIcon from "@/assets/icons/more.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { RequestStatus } from "@/utils/statuses";
import { dateTimeFormatWeb } from "@/utils/vars";
import dayjs from "dayjs";

import { AllRequestRes } from "@/types/all-requests";
import { Link } from "expo-router";
import { useTranslation } from "react-i18next";
import { ColorSchemeName, StyleSheet, View } from "react-native";
import { BaseImage } from "../BaseImage";
import { MainButton } from "../Button";
import Typography from "../Typography";

interface Props {
  data: AllRequestRes;
  colorScheme: ColorSchemeName;
  fullView?: boolean;
  onNavigate?: () => void;
  label?: string;
  departmentName: string;
  navigateLabel?: string;
}

const MastersOrderItem = ({
  data,
  colorScheme,
  fullView,
  onNavigate,
  label,
  departmentName,
  navigateLabel = "more",
}: Props) => {
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";

  const isLate = () => {
    return (
      dayjs().isBefore(data.deadline) || data.status! <= RequestStatus.accepted
    );
  };

  return (
    <View
      style={[
        styles.orderItem,
        {
          backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
        },
      ]}
    >
      <View
        style={[
          styles.row,
          {
            borderBottomColor: Colors[colorScheme || "light"].border,
          },
        ]}
      >
        <Typography>{!!label ? label : `№${data?.request_num}`}</Typography>
        <MainButton onPress={() => null} size="small" title={departmentName} />
      </View>
      {data.branch_name && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("branch")}:</Typography>
          <Typography>{data.branch_name}</Typography>
        </View>
      )}
      {fullView && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("responsible")}:</Typography>
          <Typography>{data.master_name || t("not_given")}</Typography>
        </View>
      )}
      <View
        style={[
          styles.row,
          {
            borderBottomColor: Colors[colorScheme || "light"].border,
          },
        ]}
      >
        <View
          style={[
            {
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor: isDark ? baseColors.black : baseColors.white,
              borderRadius: 20,
              flex: 1,
            },
            blockShadow,
          ]}
        >
          <Typography
            style={{
              fontSize: 14,
              color: baseColors.success,
              marginBottom: 4,
            }}
          >
            {t("creating_date")}:
          </Typography>
          <Typography style={{ fontSize: 14 }}>
            {dayjs(data?.created_at).format(dateTimeFormatWeb)}
          </Typography>
        </View>
        {!!data.deadline && (
          <View
            style={[
              {
                paddingVertical: 8,
                paddingHorizontal: 12,
                backgroundColor: isLate()
                  ? "#FDDEDE"
                  : isDark
                  ? baseColors.black
                  : baseColors.white,
                borderRadius: 20,
                flex: 1,
                position: "relative",
              },
              blockShadow,
            ]}
          >
            {isLate() && <InfoIcon style={styles.info} />}
            <Typography
              style={{
                fontSize: 14,
                color: Colors[colorScheme || "dark"].danger,
                marginBottom: 4,
              }}
            >
              {t("deadline")}:
            </Typography>
            <Typography
              style={{
                fontSize: 14,
                color: isLate()
                  ? baseColors.black
                  : !isDark
                  ? baseColors.black
                  : baseColors.white,
              }}
            >
              {dayjs(data?.deadline).format(dateTimeFormatWeb)}
            </Typography>
          </View>
        )}
      </View>
      {!!data?.status?.toString() && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("status")}:</Typography>
          <Typography>{t(RequestStatus[data?.status!])}</Typography>
        </View>
      )}

      {fullView && !!data?.extra_phone && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("phone_for_call")}:</Typography>
          <Link href={`tel:${data?.extra_phone}`}>
            <Typography>{data.extra_phone}</Typography>
          </Link>
        </View>
      )}
      {fullView && data?.product_name && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("product_name")}:</Typography>
          <Typography>{data.product_name}</Typography>
        </View>
      )}

      {fullView && (
        <View
          style={{
            width: "100%",
            paddingBottom: 8,
            borderBottomWidth: 1,
            borderBottomColor: Colors[colorScheme || "light"].border,
          }}
        >
          <Typography>{t("description")}:</Typography>
          <Typography style={{ marginTop: 8 }}>{data?.description}</Typography>
        </View>
      )}

      {fullView && !!data.comment?.length && (
        <View
          style={{
            width: "100%",
            paddingBottom: 8,
            borderBottomWidth: 1,
            borderBottomColor: Colors[colorScheme || "light"].border,
          }}
        >
          <Typography>{t("comments")}:</Typography>
          {data.comment.map((item, idx) => (
            <Typography key={idx} style={{ marginTop: 8 }}>
              {item.user_name}: {item.comment}
            </Typography>
          ))}
        </View>
      )}

      {/* ============== FILES ================== */}

      {fullView && (!!data.files?.length || !!data.file?.length) && (
        <View
          style={{
            width: "100%",
            paddingBottom: 8,
            borderBottomWidth: 1,
            borderBottomColor: Colors[colorScheme || "light"].border,
          }}
        >
          <View
            style={{
              width: "100%",
              paddingBottom: 8,
              marginTop: 12,
            }}
          >
            <Typography>{t("images")}:</Typography>

            <View style={{ flexDirection: "row", gap: 4 }}>
              {(!!data?.files?.length ? data?.files : data?.file)?.map(
                (item, idx) => (
                  <View
                    key={idx}
                    style={{
                      position: "relative",
                      borderRadius: 16,
                      overflow: "hidden",
                      ...blockShadow,
                    }}
                  >
                    <BaseImage
                      enablePreview
                      style={{
                        height: 50,
                        width: 50,
                      }}
                      source={`${item.file_path}`}
                    />
                  </View>
                )
              )}
            </View>
          </View>
        </View>
      )}

      {onNavigate && (
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 8,
          }}
        >
          <MainButton
            title={t(navigateLabel)}
            variant="tertiary"
            style={{ flex: 1, ...blockShadow }}
            onPress={onNavigate}
            icon={<MoreIcon />}
            iconPosition="right"
          />
        </View>
      )}
    </View>
  );
};

export default MastersOrderItem;

const styles = StyleSheet.create({
  orderItem: {
    borderRadius: 20,
    padding: 12,
    gap: 12,
    alignItems: "flex-start",
    justifyContent: "space-between",
    position: "relative",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 8,
    borderBottomWidth: 1,
    gap: 16,
  },
  info: {
    position: "absolute",
    top: "50%",
    right: 12,
  },
});
