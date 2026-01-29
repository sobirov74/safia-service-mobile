import { useQa, useQaCategories } from "@/api/qa";
import ArrowIcon from "@/assets/icons/arrow.svg";
import SafiaLogoIcon from "@/assets/icons/safia-logo.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors, Colors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [selectedCateg, setSelectedCateg] = useState<string>();

  const { branch } = useAuthStore();

  const { data: categs, isLoading: categLoading } = useQaCategories({
    status: 1,
  });

  const { data, isLoading } = useQa({
    category_id: selectedCateg! || categs?.[0]?.id!,
    enabled: !!selectedCateg,
    status: 1,
  });

  const selectCateg = (id: string) => setSelectedCateg(id);

  useEffect(() => {
    if (categs?.length) setSelectedCateg(categs?.[0]?.id);
  }, [categs]);

  if (categLoading || isLoading || !selectedCateg) return <Loading visible />;

  return (
    <>
      {(categLoading || isLoading) && <Loading visible />}
      <MainHeader title={t("qa")} />
      <PageContainer hasFlatlist>
        {/* <RefreshControl
                        refreshing={newsFetching}
                        onRefresh={newsRefetch}
                      /> */}
        <WhiteContainer style={{ flex: 1, position: "relative" }}>
          <View style={{ marginBottom: 20 }}>
            <FlatList
              horizontal
              style={{ marginTop: 12 }}
              showsHorizontalScrollIndicator={false}
              data={categs}
              keyExtractor={(_, idx) => `${idx}`}
              renderItem={({ item }) => (
                <MainButton
                  variant={selectedCateg === item.id ? "primary" : "secondary"}
                  title={item.title}
                  onPress={() => selectCateg(item.id)}
                  style={{ marginRight: 12, paddingVertical: 2 }}
                />
              )}
            />
          </View>
          <View
            style={{
              backgroundColor: Colors[colorScheme || "light"].border,
              width: "100%",
              height: 1,
              marginVertical: 12,
            }}
          />

          <FlatList
            data={data}
            style={{ flex: 1 }}
            contentContainerStyle={!data?.length && { flex: 1 }}
            ListEmptyComponent={<EmptyList />}
            renderItem={({ item }) => (
              <Pressable
                onPress={() =>
                  router.push({ pathname: "/qa/[id]", params: { id: item.id } })
                }
                style={[
                  styles.categoryItem,
                  {
                    borderBottomColor: !isDark
                      ? baseColors.baseBg
                      : baseColors.black600,
                  },
                ]}
              >
                <Typography>{item.question}</Typography>
                <ArrowIcon color={baseColors.primary} />
              </Pressable>
            )}
          />
          <SafiaLogoIcon
            color={"#0000000D"}
            style={{
              // marginVertical: 30,
              marginHorizontal: "auto",
              // opacity: 0.8,
              // bottom: 0,
              // position: "absolute",
            }}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  categoryItem: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    width: "100%",
    borderBottomWidth: 1,
  },
});
