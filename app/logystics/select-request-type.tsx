import { getLogysticsCategories } from "@/api/logystics";
import MyOrdersIcon from "@/assets/icons/my-orders.svg";
import InfoIcon from "@/assets/icons/reglament.svg";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { data, isLoading } = getLogysticsCategories({});

  return (
    <>
      <MainHeader title={t("create_order")} />
      <Loading visible={isLoading} />
      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginTop: 40,
              flexBasis: 1,
            }}
          >
            {data?.map((item, idx) => (
              <Pressable
                key={item.id}
                onPress={() =>
                  router.push({
                    pathname: "/logystics/create-request",
                    params: { category_id: item.id, category_name: item.name },
                  })
                }
                style={{
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                  paddingVertical: 12,
                  paddingHorizontal: 20,
                  borderRadius: 20,
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.white,
                    height: 50,
                    width: 50,

                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 16,
                    ...blockShadow,
                  }}
                >
                  {idx % 2 ? <MyOrdersIcon /> : <InfoIcon />}
                </View>

                <Typography
                  style={{ marginTop: 30, textAlign: "center", fontSize: 14 }}
                >
                  {/* {t("from_address_to_address")} */}
                  {item.name}
                </Typography>
              </Pressable>
            ))}
          </View>
        </View>
      </PageContainer>
    </>
  );
};

export default Page;
