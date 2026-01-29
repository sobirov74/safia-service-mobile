import { getMyPriceSheetsCategories } from "@/api/price-sheet";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CartIcon from "@/assets/icons/shopping-bag.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import MainSearchBlock from "@/components/MainSearchBlock";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import { usePriceSheetsCartStore } from "@/store/price-sheets-cart";
import { useIsFocused } from "@react-navigation/native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

const Page = () => {
  const isFocused = useIsFocused();
  const { t } = useTranslation();
  const router = useRouter();
  const { menu_id } = useLocalSearchParams<{ menu_id: string }>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [main_search, $main_search] = useDebounce("");

  const { cart, clearCart } = usePriceSheetsCartStore();

  const { data, isLoading, isFetching } = getMyPriceSheetsCategories({
    menu_id,
    enabled: !!menu_id,
    ...(!!main_search && { name: main_search }),
  });

  const renderCart = useMemo(() => {
    return (
      <View
        style={[
          styles.bottomBtn,
          blockShadow,
          {
            backgroundColor: isDark ? baseColors.black : baseColors.white,
          },
        ]}
      >
        <View style={{ position: "relative" }}>
          <MainButton
            size="large"
            variant="secondary"
            icon={
              <CartIcon color={isDark ? baseColors.white : baseColors.black} />
            }
            textStyle={{ fontWeight: 700 }}
            iconPosition="left"
            title={t("cart")}
            onPress={() => router.push("/price-sheet/cart")}
          />
          <View
            style={[
              styles.badge,
              { backgroundColor: isDark ? baseColors.black : baseColors.white },
              blockShadow,
            ]}
          >
            <Typography>{Object.keys(cart)?.length}</Typography>
          </View>
        </View>
      </View>
    );
  }, [cart, isDark]);

  const renderSearch = useMemo(() => {
    return (
      <MainSearchBlock
        placeholder={t("search")}
        loading={isLoading || isFetching}
        onChangeText={(e) => $main_search(e)}
      />
    );
  }, [$main_search, t, isLoading, isFetching]);

  useEffect(() => {
    if (isFocused && !!Object.keys(cart).length) {
      clearCart();
    }
  }, [isFocused, cart]);

  return (
    <>
      {/* <Loading visible={isLoading} /> */}
      <MainHeader title={t("price_sheet")} />

      <PageContainer hasFlatlist>
        <WhiteContainer>
          {renderSearch}

          <Typography
            weight={Weight.bold}
            style={{ marginTop: 12, marginBottom: 8 }}
          >
            {t("categories")}
          </Typography>

          <FlatList
            data={data}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={<View style={{ paddingBottom: 180 }} />}
            keyExtractor={(e) => e.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/price-sheet/products",
                    params: {
                      category_id: item.id,
                      category_name: item.name,
                      menu_id,
                    },
                  })
                }
                style={[
                  styles.listItem,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <View style={{ alignItems: "center", flexDirection: "row" }}>
                  <View
                    style={{
                      height: 40,
                      width: 40,
                      borderRadius: 16,
                      marginRight: 8,
                      backgroundColor: isDark
                        ? baseColors.black
                        : baseColors.white,
                    }}
                  />

                  <Typography>{item.name}</Typography>
                </View>
                <ArrowIcon color={baseColors.primary} />
              </Pressable>
            )}
          />
        </WhiteContainer>
      </PageContainer>

      {renderCart}
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  badge: {
    height: 30,
    width: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    right: 12,
    transform: [{ translateY: 10 }],
    borderRadius: 12,
  },
  listItem: {
    padding: 4,
    borderRadius: 20,
    paddingRight: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  bottomBtn: {
    padding: 16,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
});
