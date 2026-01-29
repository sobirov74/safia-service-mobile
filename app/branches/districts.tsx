import { useDistricts } from "@/api/regions";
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
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, StyleSheet, useColorScheme } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [search, setSearch] = useDebounce("");

  const { region_id } = useLocalSearchParams<{ region_id: string }>();

  const { data, isLoading } = useDistricts({
    region_id,
    enabled: !!region_id,
    status: 1,
    ...(search && { name: search }),
  });

  const renderSearch = useMemo(() => {
    return (
      <MainSearchBlock placeholder={t("search")} onChangeText={setSearch} />
    );
  }, []);

  const renderList = useMemo(() => {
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
                pathname: "/branches",
                params: { district_id: item.id },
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
  }, [data]);

  return (
    <>
      {isLoading && <Loading visible />}
      <MainHeader title={t("select_district")} />
      <PageContainer hasFlatlist>
        <WhiteContainer style={{ flex: 1, position: "relative" }}>
          {renderSearch}
          {renderList}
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
