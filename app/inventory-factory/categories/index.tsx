import { getDepartment } from "@/api/departments";
import {
  getInvFactoryCategories,
  getInvFactoryProducts,
} from "@/api/inventory";
import CallingIcon from "@/assets/icons/calling.svg";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import SearchIcon from "@/assets/icons/search.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useDebounce from "@/hooks/useDebounce";
import { useInvCartStore } from "@/store/inventory-cart";
import { InventoryProductRes } from "@/types/inventory";
import toast from "@/utils/toast";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Pressable,
  RefreshControl,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

const GAP = 8; // your horizontal + vertical gap

const Page = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [search, setSearch] = useDebounce("");
  const { t } = useTranslation();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { data: depts, isLoading: deptLoading } = getDepartment({
    id,
    enabled: !!id,
  });

  const { isLoading, data, refetch, isRefetching } = getInvFactoryCategories({
    is_active: 1,
  });

  const { isLoading: productLoading, data: prods } = getInvFactoryProducts({
    is_active: 1,
    ...(search && { name: search }),
    enabled: !!search,
  });

  const { addItem, incrementSelected, decrementSelected, cart } =
    useInvCartStore();

  const handleSelect = (item: InventoryProductRes) =>
    addItem({ ...item, amount: 1 });

  const handleIncrement = (id: string) => incrementSelected(id);
  const handleDecrement = (id: string) => decrementSelected(id);

  const renderProducts = useMemo(() => {
    if (!!search && !!prods?.items?.length)
      return (
        <FlatList
          data={prods?.items}
          keyExtractor={(i) => i.id}
          ListEmptyComponent={<EmptyList />}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            ...styles.listContainer,
            ...(!prods?.items?.length && { flex: 1 }),
          }}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: GAP,
          }}
          renderItem={({ item }) => (
            <View
              style={[
                styles.item,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <BaseImage
                source={
                  item.image
                    ? `${item.image}`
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

              {!cart[item.id] ? (
                <MainButton
                  style={{ width: "100%" }}
                  variant="tertiary"
                  title={t("to_select")}
                  onPress={() => handleSelect(item)}
                />
              ) : (
                <View
                  style={{
                    width: "100%",
                    paddingVertical: 8.5,
                    paddingHorizontal: 16,
                    borderRadius: 16,

                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-around",
                    gap: 8,
                    backgroundColor: !isDark
                      ? baseColors.white
                      : baseColors.black,
                  }}
                >
                  <Pressable
                    style={{
                      width: 25,
                      height: 25,

                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    onPress={() => handleDecrement(item.id)}
                  >
                    <MinusIcon color={baseColors.primary} />
                  </Pressable>
                  <Typography>{cart[item.id].amount}</Typography>
                  <Pressable
                    style={{
                      width: 25,
                      height: 25,

                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    onPress={() => handleIncrement(item.id)}
                  >
                    <PlusIcon color={baseColors.primary} />
                  </Pressable>
                </View>
              )}
            </View>
          )}
        />
      );
  }, [prods, search, isDark, cart]);

  const renderCategories = useMemo(() => {
    if (!prods?.items?.length)
      return (
        <FlatList
          data={data}
          ListEmptyComponent={<EmptyList />}
          showsVerticalScrollIndicator={false}
          keyExtractor={(i) => i.id}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
          numColumns={3}
          contentContainerStyle={{
            ...styles.listContainer,
            ...(!data?.length && { flex: 1 }),
          }}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: GAP,
          }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push(
                  `/inventory-factory/categories/${item.id}?category_name=${item.name}`,
                )
              }
              style={[
                styles.item,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
              ]}
            >
              <BaseImage
                source={
                  item.image
                    ? `${item.image}`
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
            </Pressable>
          )}
        />
      );
  }, [prods?.items?.length, data, isRefetching, refetch, isDark]);

  if (deptLoading) return <Loading visible />;

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader
        title={t("select_category")}
        rightChild={
          <Pressable
            style={[
              styles.middleBlock,
              blockShadow,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
            ]}
            onPress={() =>
              Linking.openURL(`tel:${depts?.phone_number}`).catch((err) =>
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

      <PageContainer hasFlatlist style={{ paddingBottom: 50 }}>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            flex: 1,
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
            {productLoading ? (
              <ActivityIndicator
                style={styles.icon}
                color={baseColors.primary}
                size="small"
              />
            ) : (
              <SearchIcon style={styles.icon} color={baseColors.primary} />
            )}
            <TextInput
              style={{
                ...styles.input,
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                color: !isDark ? baseColors.black600 : baseColors.baseBg,
              }}
              onChangeText={(e) => setSearch(e)}
              placeholderTextColor={baseColors.lightTextGray}
              placeholder={t("search_inventory")}
            />
          </View>

          {renderProducts}

          {renderCategories}
        </View>
      </PageContainer>
      {!!Object.keys(cart).length && (
        <View
          style={[
            blockShadow,
            {
              padding: 16,
              position: "absolute",
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
              bottom: 0,
              left: 0,
              right: 0,
            },
          ]}
        >
          <MainButton
            size="large"
            title={t("to_next")}
            onPress={() =>
              router.push({
                pathname: "/inventory-retail/create-request",
              })
            }
          />
        </View>
      )}
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  icon: {
    position: "absolute",
    zIndex: 4,
    left: 12,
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
  item: {
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderRadius: 20,
    marginHorizontal: GAP / 2,
    alignItems: "flex-start",
    justifyContent: "flex-end",
    flex: 1,
    flexWrap: "wrap",
  },
  image: {
    width: "100%",
    height: 90,
    resizeMode: "cover",
    borderRadius: 20,
  },
  label: {
    height: 40,
    lineHeight: 16,
    fontSize: 14,
    flexWrap: "wrap",
    paddingHorizontal: 4,
    marginTop: 12,
  },
  listContainer: { paddingVertical: 16 },
  middleBlock: {
    padding: 8,
    borderRadius: 16,
    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
});
