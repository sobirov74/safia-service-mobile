import { getHrFormSizes, getMyHrFormProduct } from "@/api/hr-forms";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import CartIcon from "@/assets/icons/shopping-bag.svg";
import { BaseImage } from "@/components/BaseImage";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useFormCartStore } from "@/store/uniform-cart";
import { HrFormsCartItems, HrFormSizesRes } from "@/types/hr-form";
import { prettyNum } from "@/utils/helper";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const [selectedSize, setSelectedSize] = useState<HrFormSizesRes>();

  const { cart, addItem, incrementSelected, decrementSelected } =
    useFormCartStore();

  const handleAddItem = (item: HrFormsCartItems) => {
    if (!selectedSize && !data?.is_universal_size)
      toast(t("please_select_size"));
    else addItem(item);
  };

  const { data, isLoading } = getMyHrFormProduct({ id, enabled: !!id });
  const { data: sizes, isLoading: sizeLoading } = getHrFormSizes({});

  const universalSize = sizes?.find((item) => item.is_universal);

  useEffect(() => {
    if (cart[id]?.size?.id) setSelectedSize(cart[id].size);
  }, []);

  return (
    <>
      <Loading visible={isLoading || sizeLoading} />
      <MainHeader title={data?.name} />

      {data && (
        <PageContainer style={{ minHeight: "100%", flex: 1 }}>
          <BaseImage
            source={`${data?.files?.at(0)?.file_path}`}
            style={{ height: "30%", width: "100%", minHeight: 300 }}
          />

          <View
            style={{
              padding: 16,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              marginTop: -50,
              height: "100%",
              paddingBottom: 60,
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            }}
          >
            <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
              {data?.name}
            </Typography>

            <Typography style={{ marginTop: 8 }}>
              {data?.description}
            </Typography>

            <Typography weight={Weight.bold} style={{ marginTop: 28 }}>
              {t("size")}
            </Typography>
            {!data.is_universal_size && (
              <View>
                <FlatList
                  horizontal
                  style={{ marginTop: 12 }}
                  showsHorizontalScrollIndicator={false}
                  data={sizes?.filter((item) => !item.is_universal)}
                  keyExtractor={(e) => e.id}
                  renderItem={({ item }) => (
                    <MainButton
                      variant={"secondary"}
                      title={item.name}
                      onPress={() => setSelectedSize(item)}
                      textStyle={{
                        color:
                          selectedSize?.id === item.id
                            ? baseColors.primary
                            : baseColors.lightTextGray,
                      }}
                      style={{
                        marginRight: 12,
                        height: 40,
                        borderColor:
                          selectedSize?.id === item.id
                            ? baseColors.primary
                            : baseColors.baseBg,
                      }}
                    />
                  )}
                />
              </View>
            )}

            <View style={styles.actionBlock}>
              <View style={{ flex: 1 }}>
                <Typography type="secondary">{t("price")}</Typography>
                <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
                  {prettyNum(data.price)} UZS
                </Typography>
              </View>
              {!cart[data?.id!] ? (
                <MainButton
                  style={{ flex: 1 }}
                  variant="primary"
                  title={t("add")}
                  onPress={() =>
                    handleAddItem({
                      amount: 1,
                      size: data.is_universal_size
                        ? universalSize
                        : selectedSize,
                      name: data?.name,
                      id: data.id,
                      image: data.files?.at(0)?.file_path,
                      price: data.price,
                    })
                  }
                />
              ) : (
                <View style={styles.incrementBtns}>
                  <Pressable
                    style={styles.actionBtn}
                    onPress={() => decrementSelected(data.id)}
                  >
                    <MinusIcon color={baseColors.white} />
                  </Pressable>
                  <Typography
                    style={{ color: baseColors.white }}
                    weight={Weight.bold}
                  >
                    {cart[data.id].amount}
                  </Typography>
                  <Pressable
                    style={styles.actionBtn}
                    onPress={() => incrementSelected(data.id)}
                  >
                    <PlusIcon color={baseColors.white} />
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        </PageContainer>
      )}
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
  incrementBtns: {
    flex: 1,
    paddingVertical: 8.5,
    paddingHorizontal: 16,
    borderRadius: 16,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 8,
    backgroundColor: baseColors.primary,
  },
  actionBtn: {
    width: 25,
    height: 25,

    alignItems: "center",
    justifyContent: "center",
  },
  actionBlock: {
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    flexDirection: "row",
    marginTop: 28,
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
  },
});

export default Page;
