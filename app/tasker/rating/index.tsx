import { getBranchRatingsAll, getTaskerTypes } from "@/api/tasker";
import DangerIcon from "@/assets/icons/danger-info.svg";
import SuccessIcon from "@/assets/icons/single-tick.svg";
import StarIcon from "@/assets/icons/star.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";

const staticDays = [7, 30, 90, 365];

const Rating = () => {
  const { t } = useTranslation();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [selectedType, setSelectedType] = useState<string>();
  const [days, setDays] = useState<number>(7);
  const { data, isLoading, refetch, isFetching, error } = getBranchRatingsAll({
    sphere: !!branch?.is_factory ? "factory" : "retail",
    country_id: branch?.country_id!,
    type_id: selectedType,
    enabled: !!branch?.country_id,
    disable_pagination: true,
    days,
  });
  const { data: taskTypes, isLoading: typesLoading } = getTaskerTypes({
    sphere: !!branch?.is_factory ? "factory" : "retail",
    is_active: true,
  });

  const keyExtractor = useCallback((item: any) => item.id, []);

  const onRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  return (
    <>
      <Loading visible={isLoading || typesLoading} />
      <MainHeader title={t("rating")} />
      <PageContainer style={{ minHeight: "100%", flex: 1 }} hasFlatlist>
        <WhiteContainer>
          <FlatList
            horizontal
            keyExtractor={(_, idx) => `${idx}`}
            showsHorizontalScrollIndicator={false}
            style={[
              styles.typeItem,
              { borderBottomColor: Colors[colorScheme || "light"].border },
            ]}
            data={[{ name: t("avg_total") }, ...(taskTypes || [])]}
            renderItem={({ item }) => (
              <MainButton
                variant={"secondary"}
                title={item.name}
                onPress={() => setSelectedType(item.id)}
                textStyle={{
                  color:
                    selectedType === item.id
                      ? baseColors.white
                      : baseColors.black,
                }}
                style={{
                  marginRight: 12,
                  height: 40,
                  backgroundColor:
                    selectedType === item.id
                      ? baseColors.primary
                      : baseColors.baseBg,
                }}
              />
            )}
          />

          <FlatList
            horizontal
            data={staticDays}
            initialNumToRender={10}
            keyExtractor={(_, idx) => `${idx}`}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <MainButton
                variant={days === item ? "secondary" : "tertiary"}
                title={`${item} ${t("days")}`}
                onPress={() => setDays(item)}
                textStyle={{
                  color:
                    days === item
                      ? baseColors.primary
                      : isDark
                      ? baseColors.white
                      : baseColors.black,
                }}
                style={{
                  marginRight: 12,
                  height: 40,
                  borderColor:
                    days === item ? baseColors.primary : baseColors.baseBg,
                }}
              />
            )}
          />
        </WhiteContainer>
        <WhiteContainer style={{ flex: 1 }}>
          <View style={styles.table}>
            <View style={styles.tHead}>
              <Typography weight={Weight.bold} style={styles.tHeadItem}>
                №
              </Typography>
              <Typography weight={Weight.bold} style={styles.tHeadBranchItem}>
                {t("branch")}
              </Typography>
              <Typography weight={Weight.bold} style={styles.tHeadItem}>
                %
              </Typography>
            </View>
            <FlatList
              initialNumToRender={30}
              ListEmptyComponent={<EmptyList />}
              data={data?.items}
              keyExtractor={keyExtractor}
              refreshControl={
                <RefreshControl refreshing={isFetching} onRefresh={onRefresh} />
              }
              renderItem={({ item, index }) => (
                <View
                  style={{
                    ...styles.tRow,
                    borderBottomColor: Colors[colorScheme || "light"].border,
                    ...(item?.id === branch?.id && {
                      backgroundColor: isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                    }),
                  }}
                >
                  <Typography style={styles.tHeadItem}>{index + 1}</Typography>
                  <Typography style={styles.tHeadBranchItem} numberOfLines={1}>
                    {item?.name}
                  </Typography>
                  {item?.id === branch?.id && (
                    <View
                      style={[
                        styles.tableMark,
                        {
                          backgroundColor: isDark
                            ? baseColors.black800
                            : baseColors.white,
                        },
                      ]}
                    >
                      <SuccessIcon />
                    </View>
                  )}
                  {(index < 3 || item?.rating === 100) &&
                    item?.rating! > 75 && (
                      <View
                        style={[
                          styles.tableMark,
                          {
                            backgroundColor: isDark
                              ? baseColors.black800
                              : baseColors.white,
                          },
                        ]}
                      >
                        <StarIcon color={baseColors.primary} />
                      </View>
                    )}
                  {!!item?.rating && item?.rating < 70 && (
                    <View
                      style={[
                        styles.tableMark,
                        {
                          backgroundColor: isDark
                            ? baseColors.black800
                            : baseColors.white,
                        },
                      ]}
                    >
                      <DangerIcon />
                    </View>
                  )}
                  <Typography style={styles.percent}>
                    {item?.rating?.toFixed(2)}
                  </Typography>
                </View>
              )}
            />
          </View>
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default Rating;

const styles = StyleSheet.create({
  tHead: {
    flexDirection: "row",
  },
  tableMark: {
    height: 30,
    width: 30,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
    marginRight: 12,
    ...blockShadow,
  },
  tRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    paddingVertical: 4,
  },
  table: {
    flex: 1,
    paddingBottom: 50,
  },
  tHeadBranchItem: {
    flex: 1,
    alignSelf: "stretch",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tHeadItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  percent: {
    textAlign: "right",
    paddingVertical: 8,
    maxWidth: 55,
    width: "100%",
  },
  typeItem: {
    paddingBottom: 12,
    borderBottomWidth: 1,
    marginBottom: 12,
  },
  middleBlock: {
    padding: 8,
    borderRadius: 16,
    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
    ...blockShadow,
  },
  item: {
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 16,
  },
  icons: {
    gap: 16,
    alignItems: "center",
    flexDirection: "row",
  },
});
