import { getInstructions } from "@/api/departments";
import { BaseImage } from "@/components/BaseImage";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { InstructionRes } from "@/types/departments";
import { dateTimeFormatWeb } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import dayjs from "dayjs";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

type SearchParams = {
  department: string;
};

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { department } = useLocalSearchParams<SearchParams>();

  const sheetRef = useRef<BottomSheetModal>(null);
  const [selected, $selected] = useState<InstructionRes>();

  const handleItem = (e: InstructionRes) => {
    sheetRef.current?.present();
    $selected(e);
  };

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const { data, isLoading } = getInstructions({ department });

  return (
    <>
      <MyBottomSheet
        hasScroll
        snapPoints={["100%", "100%"]}
        sheetRef={sheetRef}
      >
        <BottomSheetHeader onClose={handleCloseModal} label={t("news")} />

        <WhiteContainer>
          <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
            {selected?.title}
          </Typography>

          <Typography style={{ marginTop: 20 }}>
            {selected?.description}
          </Typography>
        </WhiteContainer>
      </MyBottomSheet>
      <Loading visible={isLoading} />
      <MainHeader title={t("instructions")} />
      <PageContainer hasFlatlist>
        <WhiteContainer>
          {!data?.length ? (
            <EmptyList />
          ) : (
            <FlatList
              data={data}
              initialNumToRender={10}
              keyExtractor={(e) => e.id}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handleItem(item)}
                  style={{
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                    ...styles.pressable,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                      ...styles.middleBlock,
                    }}
                  >
                    <BaseImage
                      source={item.image}
                      style={{
                        minHeight: 50,
                        height: "100%",
                        minWidth: 50,
                        width: "100%",
                        flex: 1,
                        borderRadius: 16,
                        overflow: "hidden",
                        maxWidth: 50,
                      }}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Typography
                      ellipsizeMode="tail"
                      style={{ width: 200 }}
                      numberOfLines={1}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      type="secondary"
                      ellipsizeMode="tail"
                      numberOfLines={1}
                      style={{ fontSize: 14, width: 200 }}
                    >
                      {item.description}
                    </Typography>

                    <Typography style={{ fontSize: 12, marginTop: 8 }}>
                      {dayjs(item.created_at).format(dateTimeFormatWeb)}
                    </Typography>
                  </View>
                </Pressable>
              )}
            />
          )}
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
    gap: 12,
    alignItems: "flex-start",
    justifyContent: "space-between",
    position: "relative",
    marginBottom: 12,
  },
  middleBlock: {
    padding: 8,
    borderRadius: 16,
    alignItems: "flex-start",
    alignSelf: "flex-start",
    position: "relative",
    ...blockShadow,
  },
});
