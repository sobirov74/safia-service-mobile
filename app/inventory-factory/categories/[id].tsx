import { getInvFactoryProducts } from "@/api/inventory";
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
import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  FlatList,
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
  const { t } = useTranslation();
  const { id, category_name } = useLocalSearchParams<{
    id: string;
    category_name: string;
  }>();
  const [name, $name] = useDebounce("");

  const { isLoading, data, isRefetching, refetch } = getInvFactoryProducts({
    category_id: id,
    is_active: 1,
    ...(name && { name }),
  });

  const { addItem, incrementSelected, decrementSelected, cart } =
    useInvCartStore();

  const handleSelect = (item: InventoryProductRes) =>
    addItem({ ...item, amount: 1 });

  const handleIncrement = (id: string) => incrementSelected(id);
  const handleDecrement = (id: string) => decrementSelected(id);

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={category_name} />

      <PageContainer hasFlatlist>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            paddingBottom: 120,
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
            <SearchIcon
              style={{
                position: "absolute",
                zIndex: 4,
                left: 12,
                // transform: [{ translateY: 50 }],
              }}
              color={baseColors.primary}
            />
            <TextInput
              style={{
                ...styles.input,
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                color: !isDark ? baseColors.black600 : baseColors.baseBg,
              }}
              placeholderTextColor={baseColors.lightTextGray}
              placeholder={t("search_inventory")}
              onChangeText={(e) => $name(e)}
            />
          </View>

          <FlatList
            data={data?.items}
            keyExtractor={(i) => i.id}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<EmptyList />}
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
            }
            contentContainerStyle={{
              ...styles.listContainer,
              ...(!data?.items?.length && { flex: 1 }),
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
        </View>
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
          disabled={!Object.keys(cart).length}
          size="large"
          title={t("to_next")}
          onPress={() =>
            router.push({
              pathname: "/inventory-factory/create-request",
              params: { local_items: JSON.stringify(cart) },
            })
          }
        />
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  input: {
    position: "absolute",
    inset: 0,
    zIndex: 3,
    paddingVertical: 8,
    paddingLeft: 48,
    paddingRight: 12,
    width: "100%",
    borderRadius: 20,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 20,
    marginHorizontal: GAP / 2,
    alignItems: "flex-start",
    justifyContent: "flex-end",
    flex: 1,

    flexWrap: "wrap",
  },
  image: {
    width: "100%",
    height: 120,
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
});
