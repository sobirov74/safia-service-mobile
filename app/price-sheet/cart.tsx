import { getCurrencies, priceSheetsRequestMutation } from "@/api/price-sheet";
import FilterIcon from "@/assets/icons/filter.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import MainSelect from "@/components/MainSelect";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { usePriceSheetsCartStore } from "@/store/price-sheets-cart";
import { lang as Languages } from "@/utils/languages";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";

import { baseURL } from "@/api/base_url";
import Loading from "@/components/Loader";
import toast from "@/utils/toast";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

const Cart = () => {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const { t } = useTranslation();
  const { lang, menu_id } = useLocalSearchParams<{
    lang: string;
    menu_id: string;
  }>();
  const { cart, multi_language } = usePriceSheetsCartStore();
  const isDark = colorScheme === "dark";

  const defaultLangs = Object.fromEntries(
    Array.from({ length: multi_language }, (_, i) => {
      const key = i + 1;
      return [key, lang];
    })
  );
  const [selected_lang, $selected_lang] =
    useState<Record<number, string>>(defaultLangs);

  const [selected_currency, $selected_currency] = useState<string>();

  const { data: currencies, isLoading: currencyLoading } = getCurrencies({
    menu_id,
    enabled: !!menu_id,
  });

  const items = Object.values(cart);
  const sheetRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const { mutate, isPending } = priceSheetsRequestMutation();

  const handleRequest = async () => {
    const selectedLang = Object.values(selected_lang).filter((e) => !!e).length;
    if (selectedLang < multi_language) handlePresentModalPress();
    else if (!selected_currency) handlePresentModalPress();
    else {
      const products: Record<string, number> = Object.fromEntries(
        Object.entries(cart).map(([key, value]) => [key, value.amount])
      );

      mutate(
        {
          products,
          languages: selected_lang,
          currency: selected_currency,
        },
        {
          onSuccess: async ({ file_url }) => {
            // Open with native PDF viewer
            handleCloseModal();
            router.push({
              pathname: "/price-sheet/show-pdf",
              params: {
                uri: file_url?.startsWith("https://")
                  ? file_url
                  : `${baseURL}/${file_url}`,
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
      <Loading visible={currencyLoading} />
      <MyBottomSheet snapPoints={["70%", "70%"]} sheetRef={sheetRef}>
        <BottomSheetHeader
          label={t("select_language")}
          onClose={handleCloseModal}
        />
        <WhiteContainer style={{ gap: 12 }}>
          {[...Array(multi_language)].map((_, idx) => (
            <MainSelect
              key={idx}
              label={`${t("select_language")} №${idx + 1}`}
              options={Languages}
              selectedValue={selected_lang?.[idx + 1]}
              onSelect={(e) =>
                $selected_lang((prev) => ({ ...prev, [idx + 1]: e }))
              }
            />
          ))}
          <MainSelect
            label={t("select_currency")}
            selectedValue={selected_currency}
            options={currencies
              ?.filter((e) => e.is_active)
              ?.map((item) => ({
                value: item.name,
                label: item.name,
              }))}
            // selectedValue={selected_lang?.[idx + 1]}
            onSelect={(e) => $selected_currency(e)}
          />
        </WhiteContainer>

        <View
          style={{
            padding: 16,
            position: "absolute",
            backgroundColor: isDark ? baseColors.black : baseColors.white,
            bottom: 0,
            left: 0,
            right: 0,
            ...blockShadow,
          }}
        >
          <MainButton
            title={t("to_next")}
            size="large"
            onPress={handleRequest}
            loading={isPending}
          />
        </View>
      </MyBottomSheet>

      <MainHeader
        title={t("cart")}
        rightChild={
          <Pressable
            onPress={handlePresentModalPress}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
            }}
          >
            <FilterIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer hasFlatlist>
        <WhiteContainer>
          {!!items.length ? (
            <>
              <Typography weight={Weight.bold}>{t("your_orderr")}</Typography>
              <FlatList
                data={items}
                renderItem={({ item }) => (
                  <View
                    style={[
                      styles.listItem,
                      {
                        backgroundColor: isDark
                          ? baseColors.black600
                          : baseColors.baseBg,
                      },
                    ]}
                  >
                    <Typography style={{ flex: 1 }}>
                      {item.name[lang]}
                    </Typography>

                    <View
                      style={[
                        styles.sizeBlock,
                        {
                          backgroundColor: isDark
                            ? baseColors.black
                            : baseColors.white,
                        },
                      ]}
                    >
                      <Typography style={{ fontSize: 14 }}>
                        x{item.amount}
                      </Typography>
                    </View>
                  </View>
                )}
              />
            </>
          ) : (
            <EmptyList />
          )}
        </WhiteContainer>
      </PageContainer>

      <View
        style={{
          padding: 16,
          position: "absolute",
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          bottom: 0,
          left: 0,
          right: 0,
          ...blockShadow,
        }}
      >
        <MainButton
          title={t("to_next")}
          size="large"
          onPress={handleRequest}
          loading={isPending}
        />
      </View>
    </>
  );
};

export default Cart;

const styles = StyleSheet.create({
  sizeBlock: {
    borderRadius: 16,
    // width: 'min',
    paddingHorizontal: 12,
    height: 30,
    zIndex: 2,
    alignItems: "center",
    justifyContent: "center",
    ...blockShadow,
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
  middleBlock: {
    padding: 8,
    borderRadius: 16,
    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
    ...blockShadow,
  },
});
