import { hrFormRequestMutation } from "@/api/hr-forms";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import TrashIcon from "@/assets/icons/trash.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import MainInput from "@/components/MainInput";
import { RadioButton } from "@/components/RadioButton";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { useFormCartStore } from "@/store/uniform-cart";
import { HrFormsCartItems } from "@/types/hr-form";
import { prettyNum } from "@/utils/helper";
import toast from "@/utils/toast";
import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";
import { RectButton } from "react-native-gesture-handler";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";

const partitions = [1, 2, 3, 4, 6];

const HrFormsCart = () => {
  const { t } = useTranslation();
  const phoneRef = useRef<any>(null);
  const nameRef = useRef<any>(null);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [name, setName] = useState("");
  const [selectedPart, setSelectedPart] = useState<string>();
  const [phone, setPhone] = useState("");

  const { mutate, isPending } = hrFormRequestMutation();

  const { cart, incrementSelected, decrementSelected, clearCart, deleteItem } =
    useFormCartStore();
  const { branch } = useAuthStore();
  const isEmptyCart = !Object.keys(cart).length;

  const renderTotal = useMemo(() => {
    return Object.values(cart).reduce((acc, item) => {
      acc += (item.amount || 0) * (item.price || 0);
      return acc;
    }, 0);
  }, [cart]);

  const renderPhone = useMemo(() => {
    return (
      <WhiteContainer>
        <MainInput
          maxLength={12}
          keyboardType="numeric"
          inputMode="numeric"
          label={t("input_phone_for_call")}
          placeholder={t("input")}
          forwardedRef={phoneRef}
          value={phone}
          onChangeText={(e) => setPhone(e)}
        />
      </WhiteContainer>
    );
  }, [phone, colorScheme]);

  const renderName = useMemo(() => {
    return (
      <WhiteContainer>
        <Typography weight={Weight.bold}>{t("select_name_form")}</Typography>
        <MainInput
          forwardedRef={nameRef}
          onChangeText={(e) => setName(e)}
          placeholder={t("input")}
        />
      </WhiteContainer>
    );
  }, [name, colorScheme]);

  const renderPartitions = useMemo(() => {
    return (
      <WhiteContainer>
        <Typography style={{ marginBottom: 8 }} weight={Weight.bold}>
          {t("pay_partition")}
        </Typography>

        {partitions.map((item, idx) => (
          <Pressable
            onPress={() => setSelectedPart(item.toString())}
            key={item}
            style={[
              styles.partitions,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            <RadioButton
              value={item.toString()}
              selected={selectedPart === item.toString()}
              onPress={(e) => setSelectedPart(e)}
              label={item === 1 ? t("all_at_once") : `${item} ${t("months")}`}
            />

            {item !== 1 && (
              <Typography>
                {prettyNum(Math.ceil(renderTotal / item))}{" "}
                {`UZS/${t("month_short")}`}
              </Typography>
            )}
          </Pressable>
        ))}
      </WhiteContainer>
    );
  }, [name, renderTotal, selectedPart, colorScheme]);

  const renderRightActions = (_: any, __: any, item: HrFormsCartItems) => (
    <RectButton
      style={styles.deleteButton}
      onPress={() => {
        deleteItem(item.id);
      }}
    >
      <TrashIcon />
    </RectButton>
  );

  const renderCart = useMemo(() => {
    return Object.values(cart).map((item) => (
      <Swipeable
        key={item.id}
        childrenContainerStyle={[
          styles.item,
          {
            backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
          },
        ]}
        friction={2} // slower follow; try different values
        overshootRight={false} // disable bounce
        rightThreshold={15} // when to trigger “open”
        onSwipeableOpen={() => deleteItem(item.id)}
        renderRightActions={(prog, drag) =>
          renderRightActions(prog, drag, item)
        }
      >
        {item.image && (
          <BaseImage source={item.image} style={styles.itemImage} />
        )}

        <View style={styles.itemRight}>
          {item.size?.id && !item.size.is_universal && (
            <View
              style={[
                styles.sizeBlock,
                {
                  backgroundColor: isDark ? baseColors.black : baseColors.white,
                },
              ]}
            >
              <Typography style={{ fontSize: 14 }}>
                {item.size?.name}
              </Typography>
            </View>
          )}
          <Typography style={{ width: "80%" }}>{item.name}</Typography>
          <Typography style={{ fontSize: 14 }}>{item.name}</Typography>
          <Typography style={{ marginTop: 8 }}>
            {prettyNum(item.price || 0)} UZS
          </Typography>
          <View
            style={[
              styles.incrementBtns,
              {
                backgroundColor: isDark ? baseColors.black : baseColors.white,
              },
            ]}
          >
            <Pressable
              style={styles.actionBtn}
              onPress={() => decrementSelected(item.id)}
            >
              <MinusIcon color={baseColors.primary} />
            </Pressable>
            <Typography>{cart[item.id]?.amount}</Typography>
            <Pressable
              style={styles.actionBtn}
              onPress={() => incrementSelected(item.id)}
            >
              <PlusIcon color={baseColors.primary} style={{ height: 20 }} />
            </Pressable>
          </View>
        </View>
        {/* </View> */}
      </Swipeable>
    ));
  }, [cart, colorScheme]);

  const handleRequest = () => {
    if (!name) nameRef.current?.focus();
    else if (!phone) phoneRef.current?.focus();
    else {
      mutate(
        {
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          country_id: branch?.country_id!,
          extra_phone: phone,
          client_name: name,
          installment: Number(selectedPart),
          details: Object.values(cart).map((item) => ({
            product_id: item.id,
            amount: item.amount,
            size_id: item.size?.id!,
          })),
        },
        {
          onSuccess: (data) => {
            clearCart();
            router.replace({
              pathname: "/success",
              params: {
                request_num: data.request_num,
                create_request_path: "/hr-forms/products",
              },
            });
          },
          onError: (e) => {
            toast(e.message);
          },
        }
      );
    }
  };

  return (
    <>
      <MainHeader title={t("cart")} />
      {/* <PageContainer style={{}}> */}
      {!isEmptyCart ? (
        <PageContainer style={{ marginBottom: 50 }}>
          <WhiteContainer>
            <Typography weight={Weight.bold}>{t("your_order")}</Typography>
            {renderCart}
          </WhiteContainer>

          {renderName}
          {renderPhone}
          {renderPartitions}
        </PageContainer>
      ) : (
        <WhiteContainer
          style={{
            position: "absolute",
            inset: 0,
            top: 40,
            marginTop: 8,
            flex: 1,
          }}
        >
          <EmptyList label={t("cart_empty")} />
        </WhiteContainer>
      )}

      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: 16,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          ...blockShadow,
        }}
      >
        <MainButton
          loading={isPending}
          size="large"
          title={t("to_next")}
          disabled={isEmptyCart}
          onPress={handleRequest}
        />
      </View>
    </>
  );
};

export default HrFormsCart;

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    padding: 8,
    // height: 130,
    borderRadius: 20,
    marginBottom: 12,
    gap: 12,
    position: "relative",
  },
  itemImage: { height: 114, width: 114, borderRadius: 12 },
  itemRight: { flex: 1 },
  incrementBtns: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: 16,
    borderRadius: 16,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 8,
    width: 140,
    marginTop: 12,
    height: 36,
  },
  actionBtn: {
    width: 25,
    height: 25,

    alignItems: "center",
    justifyContent: "center",
  },
  sizeBlock: {
    position: "absolute",
    top: 0,
    right: 0,
    borderRadius: 16,
    width: 50,
    height: 36,
    zIndex: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  partitions: {
    marginBottom: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 20,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  deleteButton: {
    backgroundColor: baseColors.danger,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "flex-end",
    height: 130,
    width: 150, // make it wide enough to tap
    paddingRight: 20,
    // flex: 1, // match row height
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
