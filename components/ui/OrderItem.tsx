import MoreIcon from "@/assets/icons/more.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { RequestStatus } from "@/utils/statuses";
import { dateTimeFormatWeb } from "@/utils/vars";
import dayjs from "dayjs";

import { Link } from "expo-router";
import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { ColorSchemeName, StyleSheet, View } from "react-native";
import { BaseImage } from "../BaseImage";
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

const OrderItem = ({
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
        <Typography weight={Weight.bold}>
          {!!label ? label : `№${data?.request_num || data.number}`}
        </Typography>
        {fullView ? (
          <MainButton
            onPress={() => null}
            size="small"
            title={
              typeof data?.status === "number"
                ? t(RequestStatus[data?.status!])
                : t(data?.status || departmentName)
            }
          />
        ) : (
          <MainButton
            onPress={() => null}
            size="small"
            title={departmentName}
          />
        )}
      </View>
      {fullView && !!data?.category?.name && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("category")}:</Typography>
          <Typography
            style={{ width: "60%", textAlign: "right" }}
            numberOfLines={1}
          >
            {data?.category?.name}
          </Typography>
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
      {fullView && !!data?.status?.toString() && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("status")}:</Typography>
          <Typography numberOfLines={1} style={{ overflow: "hidden" }}>
            {typeof data?.status === "number"
              ? t(RequestStatus[data?.status!])
              : t(data?.status)}
          </Typography>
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

      {fullView && !!data?.branch_name && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography>{t("branch")}:</Typography>
          <Typography numberOfLines={1} style={{ overflow: "hidden" }}>
            {data.branch_name}
          </Typography>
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
          <Typography
            numberOfLines={1}
            style={{ flex: 1, textAlign: "right", overflow: "hidden" }}
          >
            {data.product_name}
          </Typography>
        </View>
      )}
      {fullView && !!data?.master_name && (
        <View
          style={[
            styles.row,
            {
              borderBottomColor: Colors[colorScheme || "light"].border,
            },
          ]}
        >
          <Typography numberOfLines={1}>{t("responsible")}:</Typography>
          <Typography
            numberOfLines={1}
            style={{ flex: 1, textAlign: "right", overflow: "hidden" }}
          >
            {data.master_name}
          </Typography>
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
      {fullView && !!data.deny_reason && (
        <View
          style={{
            width: "100%",
            paddingBottom: 8,
            borderBottomWidth: 1,
            borderBottomColor: Colors[colorScheme || "light"].border,
          }}
        >
          <Typography>{t("deny_reason")}:</Typography>
          <Typography style={{ marginTop: 8 }}>{data?.deny_reason}</Typography>
        </View>
      )}

      {/* =============== PRODUCTS ================ */}

      {fullView && data.products && (
        <View
          style={{
            width: "100%",
            paddingBottom: 8,
          }}
        >
          <Typography>{t("inventory")}:</Typography>
          <View
            style={{
              gap: 8,
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: Colors[colorScheme || "light"].border,
            }}
          >
            {/* item */}
            {/* {data.products.map((item, idx) => ( */}

            {data.products.map((item, idx) => (
              <View
                key={idx}
                style={{
                  flexDirection: "row",
                  gap: 8,
                  alignItems: "center",
                  justifyContent: "space-between",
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
                      {
                        padding: 8,
                        backgroundColor: isDark
                          ? baseColors.black
                          : baseColors.white,
                        borderRadius: 16,
                      },
                    ]}
                  >
                    <BaseImage
                      enablePreview
                      style={{ height: 40, width: 40 }}
                      source={`${item.image}`}
                    />
                  </View>

                  <Typography style={{ width: "60%" }}>{item.name}</Typography>
                </View>
                <View
                  style={[
                    blockShadow,
                    {
                      padding: 8,
                      backgroundColor: isDark
                        ? baseColors.black
                        : baseColors.white,
                      borderRadius: 16,
                    },
                  ]}
                >
                  <Typography>x{item.count}</Typography>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* ============== FILES ================== */}

      {fullView && !!data.file?.length && (
        <View
          style={{
            width: "100%",
            paddingBottom: 8,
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
              {data?.file?.map((item, idx) => (
                <View
                  key={idx}
                  style={[
                    blockShadow,
                    {
                      position: "relative",
                      borderRadius: 16,
                      overflow: "hidden",
                    },
                  ]}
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
              ))}
            </View>
          </View>
        </View>
      )}

      {onNavigate && !fullView && (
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
            title={t("more")}
            variant="tertiary"
            style={[blockShadow, { flex: 1 }]}
            onPress={onNavigate}
            icon={<MoreIcon />}
            iconPosition="right"
          />
        </View>
      )}

      {children}
    </View>
  );
};

export default OrderItem;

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
