import { getMe } from "@/api/me";
import {
  getStaffMenu,
  staffRequestMutation,
  useStaffCheckOrder,
} from "@/api/staff";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MainTextArea from "@/components/MainTextArea";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { BaseError } from "@/types/base";
import {
  StaffFoodTypes,
  StaffProductRes,
  StaffRequestBody,
  StaffRequestProductBody,
} from "@/types/staff";
import queryClient from "@/utils/query-client";
import toast from "@/utils/toast";
import { yearMonthDate } from "@/utils/vars";
import { weekDays } from "@/utils/weekDays";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

dayjs.extend(isBetween);

const today = new Date();

const mealTitles: Record<StaffFoodTypes, string> = {
  [StaffFoodTypes.BREAD]: "bread",
  [StaffFoodTypes.FOOD]: "food_portion",
  [StaffFoodTypes.SALAD]: "salad_portion",
};

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { branch } = useAuthStore();
  const { data: me } = getMe({});
  const commentsVal = useRef<string>("");

  const { date, weekday } = useLocalSearchParams<{
    date: string;
    weekday: string;
    id: string;
  }>();
  const isToday = today.getDay() === Number(weekday);
  const [cart, setCart] = useState<Record<string, StaffRequestProductBody>>({});
  const { data: staffCheck } = useStaffCheckOrder({
    branch_id: branch?.id!,
    delivery_date: date,
    enabled: !!branch?.id && !!date,
  });

  const isBtnDisabled = useMemo(() => {
    const isCartEmpty = !Object.keys(cart)?.length;
    const start = dayjs(branch?.company_starts_at, "HH:mm:ss");
    const finish = dayjs(branch?.company_closes_at, "HH:mm:ss");
    const isBetween = dayjs().isBetween(start, finish, null, "[]");

    return (!isBetween && isToday) || isCartEmpty;
  }, [isToday, branch?.company_starts_at, cart, branch?.company_closes_at]);

  const company_id = useMemo(() => {
    if (!branch?.company_id && !!me?.branches.length)
      return me?.branches?.find((item) => item.branch?.id === branch?.id)
        ?.branch?.company?.id;
  }, [branch?.company_id, me?.branches]);

  const { data, isLoading } = getStaffMenu({
    supplier_id: branch?.company_id || company_id,
    weekday: Number(weekday),
    enabled: !!company_id || !!branch?.company_id,
  });

  const currItem = data?.items?.[0];

  const { mutate, isPending } = staffRequestMutation();

  const handleMutate = () => {
    const body: StaffRequestBody = {
      delivery_date: isToday
        ? dayjs(today).add(1, "day").format(yearMonthDate)
        : date,
      branch_id: branch?.id!,
      branch_name: branch?.name!,
      menu_id: currItem?.id!,
      items: Object.values(cart),
      ...(!!commentsVal.current && { comment: commentsVal.current }),
    };

    mutate(body, {
      onSuccess: (data) => {
        router.replace({
          pathname: "/success",
          params: {
            request_num: data.number,
            create_request_path: "/staff",
          },
        });
        queryClient.removeQueries({ queryKey: ["staffs-menu"] });
        queryClient.removeQueries({ queryKey: ["staffs-check-requests"] });
        queryClient.removeQueries({ queryKey: ["staff-menu-weekly"] });
      },
      onError: (e: BaseError) => {
        toast(e.response?.data?.detail || e.message);
      },
    });
  };

  const handleAddItem = useCallback(
    (item: StaffProductRes) => {
      setCart((prev) => {
        const current = prev[item.product_type];
        const qty = current?.quantity || 0;

        return {
          ...prev,
          // [item.product_type]: { ...current, quantity: qty + 1 },
          [item.product_type]: current
            ? { ...current, quantity: qty + 1 }
            : {
                product_type: item.product_type,
                product_id: item.id,
                product_name: item.name,
                quantity: qty + 1,
              },
        };
      });
    },
    [setCart],
  );

  const incrementSelected = useCallback(
    (id: string) => {
      setCart((prev) => {
        const current = prev[id] ?? 0;

        return {
          ...prev,
          [id]: { ...current, quantity: current.quantity + 1 },
        };
      });
    },
    [setCart, cart],
  );

  const decrementSelected = useCallback(
    (id: string) => {
      setCart((prev) => {
        const qty = prev[id].quantity;
        if (!qty) return prev;

        const newCart = { ...prev };

        if (qty > 1) {
          newCart[id].quantity = qty - 1;
        } else {
          delete newCart[id];
        }

        return newCart;
      });
    },
    [setCart],
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 50 : 0}
    >
      {isLoading && <Loading visible />}
      <MainHeader title={t("meal")} />

      <PageContainer style={{ minHeight: "100%", flex: 1 }}>
        <BaseImage
          source={currItem?.image_url || ""}
          style={{ height: "30%", width: "100%", minHeight: 300 }}
        />

        <View
          style={[
            {
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            },
            styles.mainBlock,
            blockShadow,
          ]}
        >
          <Typography
            weight={Weight.bold}
            style={{ fontSize: 20, textAlign: "center" }}
          >
            {t("food_for").replace(
              "{date}",
              `${
                !!weekday?.toString() && t(weekDays[Number(weekday)])
              } ${dayjs(date, yearMonthDate).format("DD-MM")}`,
            )}
          </Typography>

          <View>
            {!currItem?.products?.length && (
              <Typography>{t("select_company")}</Typography>
            )}
            {!staffCheck?.exists
              ? currItem?.products?.map((item) => (
                  <View
                    key={item.id}
                    style={[
                      styles.listItem,
                      {
                        backgroundColor: isDark
                          ? baseColors.black600
                          : baseColors.baseBg,
                      },
                    ]}
                  >
                    <View>
                      <Typography style={{ flex: 1 }}>
                        {t(mealTitles[item.product_type])}
                      </Typography>
                      <Typography weight={Weight.bold} style={{ flex: 1 }}>
                        {item.name}
                      </Typography>
                    </View>
                    {!cart[item?.product_type!] ? (
                      <MainButton
                        style={{ height: 36 }}
                        textStyle={{ fontSize: 14 }}
                        variant="tertiary"
                        title={t("add")}
                        onPress={() => handleAddItem(item)}
                      />
                    ) : (
                      <View
                        style={[
                          styles.incrementBtns,
                          {
                            backgroundColor: isDark
                              ? baseColors.black
                              : baseColors.white,
                          },
                        ]}
                      >
                        <Pressable
                          style={styles.actionBtn}
                          onPress={() => decrementSelected(item.product_type)}
                        >
                          <MinusIcon color={baseColors.primary} />
                        </Pressable>
                        <Typography>
                          {cart[item.product_type]?.quantity}
                        </Typography>
                        <Pressable
                          style={styles.actionBtn}
                          onPress={() => incrementSelected(item.product_type)}
                        >
                          <PlusIcon color={baseColors.primary} />
                        </Pressable>
                      </View>
                    )}
                  </View>
                ))
              : staffCheck?.order?.items?.map((item) => (
                  <View
                    key={item.id}
                    style={[
                      styles.listItem,
                      {
                        backgroundColor: isDark
                          ? baseColors.black600
                          : baseColors.baseBg,
                      },
                    ]}
                  >
                    <View>
                      <Typography style={{ flex: 1 }}>
                        {t(mealTitles[item.product_type])}
                      </Typography>
                      <Typography weight={Weight.bold} style={{ flex: 1 }}>
                        {item.product_name}
                      </Typography>
                    </View>
                    {/* {!cart[item?.product_type!] ? (
                  <MainButton
                    style={{ height: 36 }}
                    textStyle={{ fontSize: 14 }}
                    variant="tertiary"
                    title={t("add")}
                    onPress={() => handleAddItem(item)}
                  />
                ) : ( */}
                    <View
                      style={[
                        styles.incrementBtns,
                        {
                          backgroundColor: isDark
                            ? baseColors.black
                            : baseColors.white,
                        },
                      ]}
                    >
                      {/* <Pressable
                      style={styles.actionBtn}
                      onPress={() => decrementSelected(item.product_type)}
                    >
                      <MinusIcon color={baseColors.primary} />
                    </Pressable> */}
                      <Typography>{item.quantity}</Typography>
                      {/* <Pressable
                      style={styles.actionBtn}
                      onPress={() => incrementSelected(item.product_type)}
                    >
                      <PlusIcon color={baseColors.primary} />
                    </Pressable> */}
                    </View>
                  </View>
                ))}
            <View style={{ marginTop: 20 }} />
            <MainTextArea
              label={t("leave_comment")}
              defaultValue={staffCheck?.order?.comment}
              placeholder={t("input")}
              onChangeText={(t) => (commentsVal.current = t)}
            />
          </View>
        </View>
      </PageContainer>

      <View
        style={[
          styles.bottomBtn,
          {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <MainButton
          loading={isPending}
          disabled={isBtnDisabled}
          size="large"
          title={t("create_order")}
          onPress={handleMutate}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  mainBlock: {
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -50,
    height: "100%",
    paddingBottom: 60,
    flex: 1,
  },
  listItem: {
    padding: 8,
    borderRadius: 20,
    paddingRight: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  actionBtn: {
    width: 25,
    height: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  incrementBtns: {
    paddingVertical: 4,
    paddingHorizontal: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 8,
    width: 140,
    height: 36,
  },
  bottomBtn: {
    padding: 16,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    ...blockShadow,
  },
});

export default Page;
