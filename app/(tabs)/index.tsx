import { getMe } from "@/api/me";
import { useStaffCheckOrder } from "@/api/staff";
import ArrowIcon from "@/assets/icons/arrow.svg";
import BookIcon from "@/assets/icons/book.svg";
import ConcernsIcon from "@/assets/icons/concerns.svg";
import PortalIcon from "@/assets/icons/portal.svg";
import RequestsIcon from "@/assets/icons/requests.svg";
import StaffIcon from "@/assets/icons/staff.svg";
import UserFocusIcon from "@/assets/icons/user-focus.svg";
import { PageContainer } from "@/components/Container";
import HeaderWithBranch from "@/components/HeaderWithBranch";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import NewsSlider from "@/components/ui/NewsSlider";
import SearchSuggestions from "@/components/ui/search-suggestions";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useFocusedEffect } from "@/hooks/useFocusedEffect";
import useAuthStore from "@/store/auth";
import usePermissionStore from "@/store/permisison";
import { Permissions } from "@/utils/permissions";
import { yearMonthDate } from "@/utils/vars";
import dayjs from "dayjs";
import { RelativePathString, useRouter } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Dimensions,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const dataArr = [
  {
    Icon: RequestsIcon,
    title: "my_orders",
    descr: "my_orders_desc",
    link: "/my-requests",
  },
  {
    Icon: BookIcon,
    title: "infocenter",
    descr: "infocenter_descr",
    link: "/infocenter",
  },
  {
    Icon: UserFocusIcon,
    title: "tasker",
    descr: "Tasker",
    link: "/tasker",
  },
  // {
  //   Icon: PortalIcon,
  //   title: "concerns",
  //   descr: "knowledge_center_descr",
  //   link: "/concerns",
  // },
  {
    Icon: PortalIcon,
    title: "portal_reviews",
    descr: "single_portal_reviews",
    link: "/portal",
  },
];

const tomorrow = dayjs().add(1, "day").format(yearMonthDate);

const HomeScreen = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const { permissions } = usePermissionStore();
  const isDark = colorScheme === "dark";
  const router = useRouter();
  const { data: me, isLoading } = getMe({});
  const { branch } = useAuthStore();

  const { data: staffCheck, isLoading: checkerLoading } = useStaffCheckOrder({
    branch_id: branch?.id!,
    delivery_date: tomorrow,
    enabled: !!branch?.id,
  });

  const renderSearch = useMemo(() => {
    return (
      <WhiteContainer>
        <SearchSuggestions />
      </WhiteContainer>
    );
  }, [colorScheme]);

  const renderItems = useMemo(() => {
    return (
      <View
        style={[
          styles.options,
          {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        {dataArr.map(({ Icon, ...others }, idx) => (
          <Pressable
            key={idx}
            disabled={
              idx === 2 && !permissions?.has(Permissions.view_tasker_requests)
            }
            onPress={() => router.push(others.link as RelativePathString)}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              borderRadius: 20,
              padding: 16,
              flex: 1,
              minWidth: SCREEN_WIDTH > 600 ? 400 : 150,
            }}
          >
            <View
              style={[
                blockShadow,
                {
                  padding: 8,
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  alignSelf: "flex-start",
                  height: 50,
                  width: 50,
                },
              ]}
            >
              <Icon />
            </View>

            <Typography style={{ marginTop: 12, marginBottom: 4 }}>
              {t(others.title)}
            </Typography>
            <Typography type="secondary" numberOfLines={2}>
              {t(others.descr)}
            </Typography>
          </Pressable>
        ))}
      </View>
    );
  }, [colorScheme, dataArr, t, permissions]);

  const renderSlider = useMemo(() => {
    if (!me?.master?.length) return <NewsSlider />;
  }, [me?.master?.length]);

  useFocusedEffect(() => {
    if (!!me?.master?.length) router.replace("/(tabs)/home-masters");
  }, [me?.master]);

  return (
    <>
      {isLoading && <Loading visible message={t("please_wait")} />}
      <PageContainer>
        <HeaderWithBranch />
        {renderSearch}
        {renderSlider}

        <WhiteContainer>
          <Pressable
            onPress={() => router.push("/staff")} // staff
            disabled={!permissions?.has(Permissions.add_staff_request)}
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
                    blockShadow,
                    {
                      padding: 8,
                      backgroundColor: !!staffCheck?.exists
                        ? baseColors.success
                        : isDark
                          ? baseColors.black800
                          : baseColors.white,
                      borderRadius: 16,
                      alignItems: "center",
                      alignSelf: "flex-start",
                      height: 40,
                      width: 40,
                    },
                  ]}
                >
                  {checkerLoading ? (
                    <ActivityIndicator
                      color={baseColors.primary}
                      size="small"
                    />
                  ) : (
                    <StaffIcon
                      color={
                        !!staffCheck?.exists
                          ? baseColors.white
                          : baseColors.primary
                      }
                    />
                  )}
                </View>

                <Typography style={{ maxWidth: 200 }}>
                  {t(!!staffCheck?.exists ? "staff_ordered" : "order_staff")}
                </Typography>
              </View>
              <ArrowIcon color={baseColors.primary} />
            </View>
          </Pressable>
        </WhiteContainer>

        {renderItems}
        <WhiteContainer>
          <Pressable
            onPress={() => router.push("/concerns")}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              borderRadius: 20,
              padding: 16,
              flex: 1,
              minWidth: SCREEN_WIDTH > 600 ? 400 : 150,
              flexDirection: "row-reverse",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={[
                blockShadow,
                {
                  padding: 8,
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  alignSelf: "flex-start",
                  height: 50,
                  width: 50,
                },
              ]}
            >
              <ConcernsIcon />
            </View>
            <View>
              <Typography style={{ marginBottom: 4 }}>
                {t("concerns")}
              </Typography>
              <Typography type="secondary" numberOfLines={2}>
                {t("concerns_descr")}
              </Typography>
            </View>
          </Pressable>
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default HomeScreen;

export const styles = StyleSheet.create({
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 8,
    alignItems: "center",
  },
  options: {
    borderRadius: 20,
    marginTop: 12,
    padding: 16,
    marginBottom: 0,
    flexDirection: "row",
    flexWrap: "wrap",
    flex: 2,
    gap: 16,
    // paddingLeft: 16,
  },
});
