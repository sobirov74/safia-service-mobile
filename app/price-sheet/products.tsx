import { getMyPriceSheetsProducts } from "@/api/price-sheet";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import CartIcon from "@/assets/icons/shopping-bag.svg";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MyBottomSheet from "@/components/MyBottomSheet";
import { RadioButton } from "@/components/RadioButton";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { usePriceSheetsCartStore } from "@/store/price-sheets-cart";
import { PriceSheetsProductsRes } from "@/types/price-sheets";
import { lang } from "@/utils/languages";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

const Products = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const sheetRef = useRef<BottomSheetModal>(null);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [selected_lang, $selected_lang] = useState(lang.at(0));
  const { cart, addItem, incrementSelected, decrementSelected } =
    usePriceSheetsCartStore();

  const handleAddItem = (item: PriceSheetsProductsRes) => {
    addItem(item);
  };

  const { category_id, category_name, menu_id } = useLocalSearchParams<{
    category_id: string;
    category_name: string;
    menu_id: string;
  }>();

  const { data, error, isLoading } = getMyPriceSheetsProducts({
    category_id,
    language: selected_lang?.value,
  });

  const handleAddAll = useCallback(() => {
    data?.items?.forEach((item) => !cart[item.id] && addItem(item));
  }, [data?.items, cart]);

  const handleLang = (val: typeof selected_lang) => {
    handleCloseModal();
    $selected_lang(val);
  };

  const LangIcon = selected_lang?.Icon!;

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader
        title={category_name}
        rightChild={
          <Pressable
            onPress={handlePresentModalPress}
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
            }}
          >
            <View style={styles.header}>
              <LangIcon
                style={{ borderRadius: 50, overflow: "hidden" }}
                color={isDark ? baseColors.primary : baseColors.black}
              />
            </View>
          </Pressable>
        }
      />
      <PageContainer hasFlatlist>
        <WhiteContainer>
          {!!data?.items?.length && (
            <MainButton
              onPress={handleAddAll}
              title={t("add_all")}
              variant="secondary"
              icon={<PlusIcon color={baseColors.primary} />}
            />
          )}
          <FlatList
            data={data?.items}
            ListEmptyComponent={<EmptyList />}
            showsVerticalScrollIndicator={false}
            style={{ marginBottom: 50 }}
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
                  {item.name[selected_lang?.value!]}
                </Typography>

                {!cart[item?.id!] ? (
                  <MainButton
                    style={{ height: 36 }}
                    textStyle={{ fontSize: 14 }}
                    variant="tertiary"
                    title={t("add")}
                    onPress={() =>
                      handleAddItem({
                        amount: 1,
                        name: item?.name,
                        id: item.id,
                        multi_language: item.multi_language || 1,
                      })
                    }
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
                      onPress={() => decrementSelected(item.id)}
                    >
                      <MinusIcon color={baseColors.primary} />
                    </Pressable>
                    <Typography>{cart[item.id].amount}</Typography>
                    <Pressable
                      style={styles.actionBtn}
                      onPress={() => incrementSelected(item.id)}
                    >
                      <PlusIcon color={baseColors.primary} />
                    </Pressable>
                  </View>
                )}
              </View>
            )}
          />
        </WhiteContainer>
      </PageContainer>

      <View
        style={{
          padding: 16,
          // position: "absolute",
          backgroundColor: isDark ? baseColors.black : baseColors.white,
          // bottom: 0,
          // left: 0,
          // right: 0,
          ...blockShadow,
        }}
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
            onPress={() =>
              router.push({
                pathname: "/price-sheet/cart",
                params: {
                  lang: selected_lang?.value,
                  menu_id,
                },
              })
            }
          />
          <View
            style={[
              styles.badge,
              { backgroundColor: isDark ? baseColors.black : baseColors.white },
            ]}
          >
            <Typography>{Object.keys(cart)?.length}</Typography>
          </View>
        </View>
      </View>

      <MyBottomSheet sheetRef={sheetRef}>
        <BottomSheetHeader
          label={t("select_language")}
          onClose={handleCloseModal}
        />
        <View
          style={{
            width: "100%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            padding: 16,
            borderRadius: 20,
          }}
        >
          <FlatList
            data={lang}
            keyExtractor={(item) => item.label}
            renderItem={({ item: { Icon, ...item } }) => (
              <Pressable
                onPress={() => handleLang({ Icon, ...item })}
                style={{
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                  ...styles.pressable,
                }}
              >
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 50,
                    overflow: "hidden",
                    backgroundColor: "green",
                    padding: 0,

                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon style={{ width: 32, height: 32 }} />
                </View>
                <RadioButton
                  value={item.value}
                  style={{
                    flex: 1,
                    flexDirection: "row-reverse",
                    justifyContent: "space-between",
                    paddingVertical: 8,
                    borderBottomColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                    borderBottomWidth: 1,
                  }}
                  backgroundColor={isDark ? baseColors.black600 : "#EFEEEA"}
                  // color={baseColors.primary}
                  label={item.label}
                  onPress={() => handleLang({ Icon, ...item })}
                  selected={selected_lang?.value === item.value}
                />
              </Pressable>
            )}
          />
        </View>
      </MyBottomSheet>
    </>
  );
};

export default Products;

const styles = StyleSheet.create({
  header: {
    width: 32,
    height: 32,
    borderRadius: 50,
    overflow: "hidden",
    backgroundColor: "green",
    padding: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  middleBlock: {
    borderRadius: 50,
    justifyContent: "center",
    overflow: "hidden",
    alignItems: "center",
    height: 40,
    width: 40,
    ...blockShadow,
  },
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    flex: 1,
    width: "100%",
    padding: 12,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
  },
  badge: {
    height: 30,
    width: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    right: 12,
    transform: [{ translateY: 10 }],
    borderRadius: 12,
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
});
