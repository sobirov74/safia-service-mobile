import { getBranches } from "@/api/branches";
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
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, useColorScheme, View } from "react-native";
import { FlatList, Pressable } from "react-native-gesture-handler";

type CoordParams = {
  lat?: number;
  lng?: number;
  id: string;
};

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const router = useRouter();
  const [mainSearch, setMainSearch] = useDebounce("");
  const { district_id } = useLocalSearchParams<{ district_id: string }>();

  const { data: branches, isLoading: branchLoading } = getBranches({
    ...(mainSearch && { name: mainSearch }),
    ...(!!district_id && { district_id }),
    status: 1,
  });

  const handlePress = ({ lat, lng, id }: CoordParams) => {
    if (!!lat && !!lng)
      router.push({ pathname: "/branches/[id]", params: { id } });
    else toast("No latitude/longitude");
  };

  return (
    <>
      <Loading visible={branchLoading} />
      <MainHeader title={t("search_branches")} />

      <PageContainer hasFlatlist>
        <WhiteContainer>
          <MainSearchBlock
            placeholder={t("search")}
            onChangeText={(e) => setMainSearch(e)}
          />
        </WhiteContainer>

        <WhiteContainer style={{ flex: 1 }}>
          <FlatList
            data={branches?.items}
            showsVerticalScrollIndicator={false}
            initialNumToRender={15}
            style={{ flex: 1 }}
            contentContainerStyle={!branches?.items?.length && { flex: 1 }}
            ListEmptyComponent={<EmptyList />}
            renderItem={({ item: branch }) => (
              <Pressable
                onPress={() =>
                  handlePress({
                    lat: branch?.latitude,
                    lng: branch?.longitude,
                    id: branch.id,
                  })
                }
                // latitude={branch?.latitude}
                // longitude={branch?.longitude}
                style={[
                  styles.pressable,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <Typography style={{ maxWidth: 200 }}>
                    {branch.name}
                  </Typography>
                </View>
                <ArrowIcon color={baseColors.primary} />
              </Pressable>
            )}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
    justifyContent: "space-between",
    flex: 1,
  },
});
