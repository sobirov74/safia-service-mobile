import { useQaById } from "@/api/qa";
import { BaseImage } from "@/components/BaseImage";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

type Params = {
  id: string;
};

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { id } = useLocalSearchParams<Params>();

  const { data, isLoading } = useQaById({ enabled: !!id, id });

  return (
    <>
      {isLoading && <Loading visible />}
      <MainHeader title={data?.question || t("qa")} />

      <PageContainer>
        <WhiteContainer>
          <View
            style={[
              styles.images,
              {
                backgroundColor: isDark
                  ? baseColors.black800
                  : baseColors.white,
              },
            ]}
          >
            <FlatList
              data={data?.images}
              keyExtractor={(_, idx) => `${idx}`}
              horizontal
              style={{ padding: 4 }}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <Pressable
                  //    onPress={() => handleNews(item)}
                  style={[
                    blockShadow,
                    styles.list,
                    {
                      backgroundColor: isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                      borderColor: isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                    },
                  ]}
                >
                  <BaseImage
                    source={item}
                    style={{
                      height: 180,
                      width: "100%",
                      minWidth: 280,
                      flex: 1,
                    }}
                  />
                </Pressable>
              )}
            />
          </View>

          <Typography>{data?.answer_body}</Typography>
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  images: {
    borderRadius: 20,
    marginBottom: 20,
    height: 180,
    flexDirection: "row",
    gap: 12,
  },
  list: {
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    minWidth: 300,
    width: "100%",
    height: "100%",
    marginRight: 12,
  },
});
