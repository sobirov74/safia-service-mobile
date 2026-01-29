import { getDepartment } from "@/api/departments";
import { getTransportationPeriods } from "@/api/transportation";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CallingIcon from "@/assets/icons/calling.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { MainImagePicker } from "@/components/ImagePicker";
import Loading from "@/components/Loader";
import MainInput from "@/components/MainInput";
import MyBottomSheet from "@/components/MyBottomSheet";
import { RadioButton } from "@/components/RadioButton";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { TransportationPeriodRes } from "@/types/transportation";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

type ParamsType = {
  category_id: string;
  category_name: string;
};

const Page = () => {
  const { t } = useTranslation();
  const { category_id, category_name } = useLocalSearchParams<ParamsType>();
  const productRef = useRef<any>(null);
  const productVal = useRef("");
  const productQntRef = useRef<any>(null);
  const productQntVal = useRef("");
  const commentRef = useRef<any>(null);
  const commentVal = useRef("");
  const phoneRef = useRef<any>(null);
  const phoneVal = useRef("");
  const sheetRef = useRef<BottomSheetModal>(null);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [selectedTime, setSelectedTime] = useState<TransportationPeriodRes>();
  const [uploaded_files, setUploadedFiles] = useState<string[]>([]);

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isLoading: deptLoading } = getDepartment({ id, enabled: !!id });

  const { data: periods, isLoading } = getTransportationPeriods({});

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleSelectPeriod = (item: TransportationPeriodRes) => {
    handleCloseModal();
    setSelectedTime(item);
  };

  const handleRequest = () => {
    if (!productRef.current) productRef.current?.focus();
    else if (!productVal.current) productQntRef.current?.focus();
    else if (!selectedTime) handlePresentModalPress();
    else if (!phoneVal.current) phoneRef.current?.focus();
    else if (!commentVal.current) commentRef.current?.focus();
    else
      router.push({
        pathname: "/transportations/preview",
        params: {
          category_id,
          category_name,
          product_name: productVal.current,
          amount: productQntVal.current,
          extra_phone: phoneVal.current,
          description: commentVal.current,
          period_id: selectedTime?.id,
          period_name: selectedTime?.name,
          files: JSON.stringify(uploaded_files),
        },
      });
  };

  const renderName = useMemo(() => {
    return (
      <MainInput
        label={t("input_product_name")}
        placeholder={t("input")}
        forwardedRef={productRef}
        onChangeText={(e) => (productVal.current = e)}
      />
    );
  }, [productVal.current]);

  const renderProductQnt = useMemo(() => {
    return (
      <MainInput
        keyboardType="numeric"
        inputMode="numeric"
        label={t("quantity")}
        placeholder={t("input")}
        forwardedRef={productQntRef}
        onChangeText={(e) => (productQntVal.current = e)}
      />
    );
  }, [productQntVal.current]);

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

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("comment_logystics")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current]);

  if (isLoading || deptLoading) return <Loading visible />;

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

      <MyBottomSheet sheetRef={sheetRef} snapPoints={["70%", "70%"]}>
        <BottomSheetHeader
          label={t("select_delivery_period")}
          onClose={handleCloseModal}
        />

        <FlatList
          data={periods}
          style={{
            backgroundColor: isDark ? baseColors.black : baseColors.white,
            paddingHorizontal: 16,
          }}
          renderItem={({ item: period }) => (
            <RadioButton
              style={{
                flex: 1,
                flexDirection: "row-reverse",
                justifyContent: "space-between",
                width: "100%",
                paddingVertical: 12,

                borderBottomColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                borderBottomWidth: 1,
              }}
              label={period.name}
              value={period.id}
              selected={selectedTime?.id === period.id}
              onPress={() => handleSelectPeriod(period)}
            />
          )}
        />
      </MyBottomSheet>

      <PageContainer>
        <WhiteContainer>{renderName}</WhiteContainer>

        <WhiteContainer>{renderProductQnt}</WhiteContainer>

        <WhiteContainer>
          <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
            {t("select_delivery_period")}
          </Typography>
          <Pressable
            onPress={handlePresentModalPress}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              ...styles.categorySelect,
            }}
          >
            <Typography type={!selectedTime ? "secondary" : "base"}>
              {selectedTime?.name || t("select")}
            </Typography>
            <ArrowIcon color={baseColors.primary} />
          </Pressable>
        </WhiteContainer>

        <WhiteContainer>{renderPhone}</WhiteContainer>
        <WhiteContainer>{renderComment}</WhiteContainer>

        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <MainImagePicker onChange={(e) => setUploadedFiles(e)} />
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
  addressIcon: {
    borderRadius: 16,
    height: 40,
    width: 40,

    alignItems: "center",
    justifyContent: "center",
  },
  branchBlock: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
    padding: 5,

    gap: 5,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
});
