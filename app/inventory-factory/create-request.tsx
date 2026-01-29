import { getDepartment } from "@/api/departments";
import CallingIcon from "@/assets/icons/calling.svg";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { ImagePickerRefType, MainImagePicker } from "@/components/ImagePicker";
import Loading from "@/components/Loader";
import MainInput from "@/components/MainInput";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { useInvCartStore } from "@/store/inventory-cart";
import { InventoryProductRes } from "@/types/inventory";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, View } from "react-native";

interface LocalItem extends InventoryProductRes {
  count: number;
}
export interface LocalItems {
  [k: string]: LocalItem;
}

const Page = () => {
  const { t } = useTranslation();
  const commentRef = useRef<any>(null);
  const commentVal = useRef("");
  const phoneRef = useRef<any>(null);
  const phoneVal = useRef("");
  const pickerRef = useRef<ImagePickerRefType | null>(null);
  const router = useRouter();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [uploaded_files, $uploaded_files] = useState<string[]>([]);

  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { data, isLoading: deptLoading } = getDepartment({ id, enabled: !!id });

  const { incrementSelected, decrementSelected, cart } = useInvCartStore();

  const handleIncrement = (id: string) => incrementSelected(id);
  const handleDecrement = (id: string) => decrementSelected(id);

  const handleRequest = () => {
    if (!commentVal.current) commentRef.current?.focus();
    else if (!phoneVal.current) phoneRef.current?.focus();
    else if (!uploaded_files.length) pickerRef.current?.pickImage();
    else
      router.push({
        pathname: "/inventory-factory/preview",
        params: {
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          country_id: branch?.country_id,
          description: commentVal.current,
          extra_phone: phoneVal.current,
          files: JSON.stringify(uploaded_files),
        },
      });
  };

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("input_comment_order")}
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

  const renderItems = useMemo(() => {
    return Object.values(cart).map((item) => (
      <View
        key={item.id}
        style={{
          alignItems: "center",
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            flex: 1,
          }}
        >
          <View
            style={{
              ...blockShadow,
              padding: 8,
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
              borderRadius: 16,
              alignItems: "center",
              justifyContent: "center",
              alignSelf: "flex-start",
              height: 50,
              width: 50,
            }}
          >
            <BaseImage
              source={`${item.image}`}
              style={{ height: 42, width: 42, borderRadius: 10 }}
            />
          </View>
          <Typography style={{ flex: 1 }}>
            {item.name} - {item.image}
          </Typography>
        </View>
        <View
          style={[
            styles.actionBtn,
            blockShadow,
            {
              backgroundColor: !isDark ? baseColors.white : baseColors.black,
            },
          ]}
        >
          <Pressable
            style={{
              width: 18,
              height: 18,
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={() => handleDecrement(item.id)}
          >
            <MinusIcon color={baseColors.primary} />
          </Pressable>
          <Typography>{cart[item.id]?.amount}</Typography>
          <Pressable
            style={{
              width: 18,
              height: 18,
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={() => handleIncrement(item.id)}
          >
            <PlusIcon color={baseColors.primary} />
          </Pressable>
        </View>
      </View>
    ));
  }, [cart, colorScheme]);

  if (deptLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
            onPress={() =>
              Linking.openURL(`tel:${data?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`),
              )
            }
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      {/* <Loading visible={isLoading} /> */}
      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
            {t("inventory")}
          </Typography>

          {renderItems}
        </View>

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderComment}
        </View>

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {renderPhone}
        </View>

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <MainImagePicker
            ref={pickerRef}
            onChange={(e) => $uploaded_files(e)}
          />
        </View>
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
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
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
  actionBtn: {
    // width: "100%",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 12,
  },
});
