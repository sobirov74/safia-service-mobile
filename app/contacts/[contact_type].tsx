import { useContacts } from "@/api/contacts";
import ArrowIcon from "@/assets/icons/arrow.svg";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MainSearchBlock from "@/components/MainSearchBlock";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors } from "@/constants/Colors";
import useDebounce from "@/hooks/useDebounce";
import { ContactType } from "@/types/contacts";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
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
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [search, setSearch] = useDebounce("");

  const { contact_type } = useLocalSearchParams<{
    contact_type: ContactType;
  }>();

  const { data, isLoading } = useContacts({
    contactType: contact_type,
    enabled: !!contact_type,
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
                pathname: "/contacts/show-contact",
                params: { contact_type, data: JSON.stringify(item) },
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
            <View>
              <Typography weight={Weight.bold}>
                {item.division?.name}
              </Typography>
              <Typography
                style={{ textTransform: "capitalize" }}
                numberOfLines={1}
              >
                {item.name?.toLowerCase()}
              </Typography>
            </View>
            <ArrowIcon color={baseColors.primary} />
          </Pressable>
        )}
      />
    );
  }, [data, contact_type]);

  return (
    <>
      {isLoading && <Loading visible />}
      <MainHeader title={t(contact_type)} />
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
