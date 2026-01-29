import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { RequestStatus, RequestStatusColors } from "@/utils/statuses";
import { dateTimeFormatWeb } from "@/utils/vars";
import dayjs from "dayjs";

import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { ColorSchemeName, Pressable, StyleSheet, View } from "react-native";
import { MainButton } from "../Button";
import Typography, { Weight } from "../Typography";

type DataType = {
  extra_phone?: string;
  master_name?: string;
  description?: string;
  branch_name?: string;
  id?: string;
  request_num?: number;
  number?: number;
  deny_reason?: string;
  category?: {
    name: string;
    deadline_hours?: number;
  };
  file?: {
    id?: string;
    file_path: string;
  }[];
  products?: {
    id: string;
    image?: string;
    name: string;
    count?: number;
  }[];

  status?: number | string;
  product_name?: string;
  deadline?: string;
  created_at?: string;
  finished_at?: string;
};

interface Props {
  data: DataType;
  colorScheme?: ColorSchemeName;
  fullView?: boolean;
  onNavigate?: () => void;
  label?: string;
  departmentName: string;
  children?: ReactNode;
}

const ListOrderItem = ({
  data,
  colorScheme,
  fullView,
  onNavigate,
  label,
  departmentName,
  children,
}: Props) => {
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";

  return (
    <Pressable
      onPress={onNavigate}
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
        <Typography weight={Weight.bold}>
          {!!label ? label : `№${data?.request_num || data.number}`}
        </Typography>

        <MainButton
          onPress={() => null}
          size="small"
          style={{
            backgroundColor: RequestStatusColors[data.status as RequestStatus],
          }}
          title={
            typeof data?.status === "number"
              ? t(RequestStatus[data?.status!])
              : t(data?.status || departmentName)
          }
        />
      </View>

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
            blockShadow,
            {
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor: isDark ? baseColors.black : baseColors.white,
              borderRadius: 20,
              flex: 1,
            },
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
          <Typography style={{ fontSize: 14 }} numberOfLines={1}>
            {dayjs(data?.created_at).format(dateTimeFormatWeb)}
          </Typography>
        </View>
        {!!data.deadline && (
          <View
            style={[
              blockShadow,
              {
                paddingVertical: 8,
                paddingHorizontal: 12,
                backgroundColor: isDark ? baseColors.black : baseColors.white,
                borderRadius: 20,
                flex: 1,
              },
            ]}
          >
            <Typography
              style={{
                fontSize: 14,
                color: Colors[colorScheme || "dark"].danger,
                marginBottom: 4,
              }}
            >
              {t("deadline")}:
            </Typography>
            <Typography style={{ fontSize: 14 }}>
              {dayjs(data?.deadline).format(dateTimeFormatWeb)}
            </Typography>
          </View>
        )}
      </View>
      {children}
    </Pressable>
  );
};

export default ListOrderItem;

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
});
