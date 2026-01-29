import { getMyHrFormCategories, getMyHrFormProducts } from "@/api/hr-forms";
import FilterIcon from "@/assets/icons/filter.svg";
import SearchIcon from "@/assets/icons/search.svg";
import CartIcon from "@/assets/icons/shopping-bag.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import { useFormCartStore } from "@/store/uniform-cart";
import { prettyNum } from "@/utils/helper";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, TextInput, View } from "react-native";

const GAP = 8; // your horizontal + vertical gap

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [selectedCategory, setSelectedCategory] = useState<string>();
  const [name, setName] = useDebounce("");

  const { isLoading: productsLoading, data: products } = getMyHrFormProducts({
    ...(name && { name }),
    category_id: selectedCategory,
    is_active: 1,
  });

  const { cart } = useFormCartStore();

  const {
    isLoading: categoryLoading,
    data: categories,
    error,
  } = getMyHrFormCategories({
    ...(name && { name }),
    is_active: 1,
  });

  const renderSearch = useMemo(() => {
    return (
      <TextInput
        style={{
          ...styles.input,
          backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
          color: !isDark ? baseColors.black600 : baseColors.baseBg,
        }}
        onChangeText={(e) => setName(e)}
        placeholderTextColor={baseColors.lightTextGray}
        placeholder={t("search")}
      />
    );
  }, [name, isDark]);

  return (
    <>
      <Loading visible={productsLoading || categoryLoading} />
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
          >
            <FilterIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer hasFlatlist style={{ paddingBottom: 120 }}>
        <View
          style={{
            padding: 12,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <View
            style={{
              position: "relative",

              alignItems: "center",
              flexDirection: "row",
              height: 42,
            }}
          >
            <SearchIcon
              style={{
                position: "absolute",
                zIndex: 4,
                left: 12,
              }}
              color={baseColors.primary}
            />
            {renderSearch}
          </View>

          <FlatList
            horizontal
            style={{ marginVertical: 12, minHeight: 40 }}
            showsHorizontalScrollIndicator={false}
            data={[
              {
                name: t("all"),
                description: "",
                id: undefined,
              },
              ...(categories || []),
            ]}
            keyExtractor={(e, idx) => `${idx}`}
            renderItem={({ item }) => (
              <MainButton
                variant={selectedCategory === item.id ? "primary" : "secondary"}
                title={item.name}
                onPress={() => setSelectedCategory(item.id)}
                style={{ marginRight: 12, paddingVertical: 2 }}
              />
            )}
          />

          <FlatList
            data={products}
            keyExtractor={(i) => i.id}
            numColumns={2}
            contentContainerStyle={styles.listContainer}
            columnWrapperStyle={{
              justifyContent: "space-between",
              marginBottom: GAP,
            }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => router.push(`/hr-forms/products/${item.id}`)}
                style={[
                  styles.prodItem,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <BaseImage
                  source={
                    item.files?.at(0)?.file_path
                      ? `${item.files?.at(0)?.file_path}`
                      : require("@/assets/images/demo.png")
                  }
                  style={styles.image}
                />

                <Typography
                  ellipsizeMode="tail"
                  numberOfLines={2}
                  style={styles.label}
                >
                  {item.name}
                </Typography>

                <Typography
                  ellipsizeMode="tail"
                  style={styles.label}
                  numberOfLines={2}
                >
                  {prettyNum(item.price)} UZS
                </Typography>

                <MainButton
                  textStyle={{ fontWeight: 700 }}
                  style={{ width: "100%", marginTop: 20 }}
                  variant="tertiary"
                  title={t("more")}
                  onPress={() => router.push(`/hr-forms/products/${item.id}`)}
                />
              </Pressable>
            )}
          />
        </View>
      </PageContainer>
      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black : baseColors.white,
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
            onPress={() => router.push("/hr-forms/cart")}
          />
          <View
            style={[
              blockShadow,
              styles.badge,
              { backgroundColor: isDark ? baseColors.black : baseColors.white },
            ]}
          >
            <Typography>{Object.keys(cart)?.length}</Typography>
          </View>
        </View>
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
  block: {
    padding: 16,
    borderRadius: 20,
    marginTop: 12,
  },
  item: {
    borderRadius: 20,
    padding: 12,
    width: "47%",
  },
  items: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
  },
  input: {
    position: "absolute",
    inset: 0,
    zIndex: 3,
    paddingVertical: 8,
    paddingLeft: 48,
    paddingRight: 12,
    borderRadius: 20,
  },
  prodItem: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 20,
    marginHorizontal: GAP / 2,
    alignItems: "flex-start",
    justifyContent: "space-between",
    flex: 1,
    // flexWrap: "wrap",
  },
  image: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
    borderRadius: 20,
    // objectFit: "contain",
    marginBottom: 12,
  },
  label: {
    // height: 40,
    lineHeight: 16,
    fontSize: 14,
    flexWrap: "wrap",
    paddingHorizontal: 4,
    // marginTop: 12,
  },
  listContainer: { paddingVertical: 16 },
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
});
