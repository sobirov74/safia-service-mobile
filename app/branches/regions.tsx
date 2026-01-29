import { getBranches } from "@/api/branches";
import { useRegions } from "@/api/regions";
import ArrowIcon from "@/assets/icons/arrow.svg";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MainSearchBlock from "@/components/MainSearchBlock";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors } from "@/constants/Colors";
import useDebounce from "@/hooks/useDebounce";
import useAuthStore from "@/store/auth";
import { router } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, useColorScheme } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { branch } = useAuthStore();
  const [search, setSearch] = useDebounce("");

  const { data, isLoading } = useRegions({
    country_id: branch?.country_id || "",
    status: 1,
  });

  const { data: branches, isLoading: branchesLoading } = getBranches({
    country_id: branch?.country_id || "",
    enabled: !!search,
    name: search,
  });

  const renderSearch = useMemo(() => {
    return (
      <MainSearchBlock placeholder={t("search")} onChangeText={setSearch} />
    );
  }, []);

  const renderRegions = useMemo(() => {
    if (!search)
      return (
        <FlatList
          data={data}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={!data?.length && { flex: 1 }}
          ListEmptyComponent={<EmptyList />}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/branches/districts",
                  params: { region_id: item.id },
                })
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
              <Typography>{item.name}</Typography>
              <ArrowIcon color={baseColors.primary} />
            </Pressable>
          )}
        />
      );
  }, [data, search]);

  const renderBranches = useMemo(() => {
    if (!!search)
      return (
        <FlatList
          data={branches?.items}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={!data?.length && { flex: 1 }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/branches/[id]",
                  params: { region_id: item.id, id: item.id },
                })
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
              <Typography>{item.name}</Typography>
              <ArrowIcon color={baseColors.primary} />
            </Pressable>
          )}
        />
      );
  }, [branches, search]);

  return (
    <>
      {isLoading && <Loading visible />}
      <MainHeader title={t("branch_addresses")} />
      <PageContainer hasFlatlist>
        <WhiteContainer style={{ flex: 1, position: "relative" }}>
          {renderSearch}
          {!!data?.length && !branches?.items?.length && (
            <Typography style={{ textAlign: "center", marginTop: 12 }}>
              {t("select_region")}
            </Typography>
          )}

          {renderRegions}
          {renderBranches}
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
