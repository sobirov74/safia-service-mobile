import { getMe } from "@/api/me";
import { getNews, NewsRes } from "@/api/news";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, useColorScheme, View } from "react-native";
import { BaseImage } from "../BaseImage";
import BottomSheetHeader from "../BottomSheetHeader";
import HugeText from "../HugeText";
import Loading from "../Loader";
import MyBottomSheet from "../MyBottomSheet";
import Typography, { Weight } from "../Typography";
import WhiteContainer from "../WhiteContainer";

const NewsSlider = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const { branch } = useAuthStore();
  const isDark = colorScheme === "dark";
  const { data: me } = getMe({});
  const { data: news, isLoading } = getNews({
    status: 1,
    enabled: !!me?.id && !me?.master?.length && !!branch?.country_id,
  });

  const sheetRef = useRef<BottomSheetModal>(null);
  const [selected_news, $selected_news] = useState<NewsRes>();

  const handleNews = (e: NewsRes) => {
    sheetRef.current?.present();
    $selected_news(e);
  };

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  if (isLoading) return <Loading visible />;

  return (
    <>
      <MyBottomSheet hasScroll snapPoints={["65%", "100%"]} sheetRef={sheetRef}>
        <BottomSheetHeader onClose={handleCloseModal} label={t("news")} />
        <WhiteContainer>
          <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
            {selected_news?.title}
          </Typography>

          {!!selected_news?.description && (
            <HugeText
              style={{ marginTop: 20, overflow: "scroll" }}
              text={selected_news?.description}
            />
          )}
        </WhiteContainer>
      </MyBottomSheet>

      <View
        style={{
          padding: 12,
          borderRadius: 20,
          marginTop: 12,
          height: 180,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          flexDirection: "row",
          gap: 12,
        }}
      >
        <FlatList
          data={news}
          keyExtractor={(e) => e.id}
          horizontal
          style={{ padding: 4 }}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => handleNews(item)}
              style={[
                blockShadow,
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                  borderRadius: 20,
                  borderColor: isDark ? baseColors.black600 : baseColors.baseBg,
                  overflow: "hidden",
                  borderWidth: 1,
                  minWidth: 300,
                  height: "100%",
                  marginRight: 12,
                },
              ]}
            >
              <BaseImage
                source={item.file_url}
                style={{ height: 180, width: "100%", minWidth: 280, flex: 1 }}
              />
            </Pressable>
          )}
        />
      </View>
    </>
  );
};

export default NewsSlider;
