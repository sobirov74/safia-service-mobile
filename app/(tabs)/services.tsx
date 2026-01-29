import { getDepartments } from "@/api/departments";
import RowsActiveIcon from "@/assets/icons/2-blocks-active.svg";
import RowsIcon from "@/assets/icons/2-blocks.svg";
import ColsActiveIcon from "@/assets/icons/4-blocks-active.svg";
import ColsIcon from "@/assets/icons/4-blocks.svg";
import ArrowIcon from "@/assets/icons/arrow.svg";
import SearchIcon from "@/assets/icons/search.svg";
import { BaseImage } from "@/components/BaseImage";
import { PageContainer } from "@/components/Container";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import useIsReady from "@/hooks/userIsReady";
import usePermissionStore from "@/store/permisison";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  TextInput,
  useColorScheme,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function TabTwoScreen() {
  const { t } = useTranslation();
  const [isRow, setIsRow] = useState(false);
  const { permissions } = usePermissionStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const router = useRouter();
  const isReady = useIsReady();
  const [search, setSearch] = useState("");

  const { isLoading, data: services = [] } = getDepartments({ status: 1 });

  const filteredData = useMemo(() => {
    if (!services) return [];

    const term = search.trim().toLowerCase();
    if (!term) return services; // if search is empty -> show initial list

    return services.filter((service) =>
      service?.name?.toLowerCase().includes(term)
    );
  }, [services, search]);

  const RowIcon = isRow ? RowsIcon : RowsActiveIcon;
  const ColIcon = !isRow ? ColsIcon : ColsActiveIcon;

  const renderSearch = useMemo(() => {
    return (
      <View
        style={{
          padding: 12,
          borderRadius: 20,
          marginTop: 12,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
        }}
      >
        <View
          style={{
            position: "relative",
            alignItems: "center",
            flexDirection: "row",
            height: 42,
          }}
        >
          <SearchIcon
            style={{
              position: "absolute",
              zIndex: 4,
              left: 12,
            }}
            color={baseColors.primary}
          />
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                color: !isDark ? baseColors.black600 : baseColors.baseBg,
              },
            ]}
            onChangeText={setSearch}
            placeholderTextColor={baseColors.lightTextGray}
            placeholder={t("search_service")}
          />
        </View>
      </View>
    );
  }, [isDark]);

  const renderList = useMemo(() => {
    return (
      <View
        style={{
          gap: 8,
          flexDirection: isRow ? "row" : "column",
          backgroundColor: isDark ? baseColors.black : baseColors.white,
          paddingHorizontal: 12,
          flexWrap: "wrap",
          width: "100%",
          paddingBottom: 20,
        }}
      >
        {filteredData?.map((item) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: `${item.code}` as any,
                params: { id: item.id },
              })
            }
            disabled={item.working_status === false}
            key={item.name}
            style={{
              position: "relative",
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              gap: 12,
              flexDirection: isRow ? "column" : "row",
              marginBottom: 8,
              borderRadius: 20,
              padding: isRow ? 12 : 4,
              width: !isRow ? "100%" : SCREEN_WIDTH > 600 ? "32.8%" : "47%",
              ...(!isRow && { alignItems: "center" }),
            }}
          >
            <BaseImage
              source={item.logo}
              style={{
                minHeight: isRow ? 100 : 50,
                minWidth: isRow ? 100 : 50,
                height: "100%",
                width: "100%",
                flex: 1,
                borderRadius: 16,
                overflow: "hidden",
                ...(!isRow && { maxWidth: 50 }),
              }}
            />

            <View>
              <Typography style={{ lineHeight: 20, marginBottom: 4 }}>
                {t(item.name)}
              </Typography>
              <View
                style={{
                  minWidth: "100%",
                  marginTop: isRow ? 4 : 0,
                }}
              >
                <Typography
                  style={{
                    width: isRow ? "100%" : "40%",
                    height: isRow ? 40 : 20,
                    overflow: "hidden",
                    lineHeight: 18,
                  }}
                  type="secondary"
                  numberOfLines={isRow ? 2 : 1}
                  ellipsizeMode="tail"
                >
                  {t(item.title)}
                </Typography>
              </View>
            </View>

            {item.working_status === false && (
              <View
                style={[
                  styles.techWork,
                  {
                    right: !isRow ? "10%" : "5%",
                    ...(isRow && { top: "5%" }),
                  },
                ]}
              >
                {/* <LaptopIcon color={baseColors.black} /> */}
                <Typography
                  style={{
                    fontSize: 9,
                    color: baseColors.black,
                    textAlign: "center",
                  }}
                  weight={Weight.bold}
                >
                  {t("technical_works")}
                </Typography>
              </View>
            )}

            {!isRow && (
              <ArrowIcon
                style={{
                  position: "absolute",
                  right: 16,
                  top: "60%",
                  transform: [{ translateY: -10 }],
                }}
                color={baseColors.primary}
              />
            )}
          </Pressable>
        ))}
      </View>
    );
  }, [isRow, isDark, t, permissions, filteredData]);

  return (
    <PageContainer>
      <Loading visible={!isReady || isLoading} />
      {renderSearch}
      <View
        style={{
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderRadius: 20,
          marginTop: 12,
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: isDark ? baseColors.black : baseColors.white,
        }}
      >
        <Typography weight={Weight.bold} style={{ flex: 1 }}>
          {t("services")}
        </Typography>
        <View
          style={[
            blockShadow,
            {
              padding: 8,
              flexDirection: "row",
              borderRadius: 16,
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <Pressable
            style={{
              paddingHorizontal: 12,
              borderRightColor: "#EFEEEA",
              borderRightWidth: 1,
            }}
            onPress={() => setIsRow(false)}
          >
            <RowIcon />
          </Pressable>

          <Pressable
            style={{
              paddingHorizontal: 12,
            }}
            onPress={() => setIsRow(true)}
          >
            <ColIcon />
          </Pressable>
        </View>
      </View>

      {renderList}
    </PageContainer>
  );
}

const styles = StyleSheet.create({
  input: {
    position: "absolute",
    inset: 0,
    zIndex: 3,
    paddingVertical: 8,
    paddingLeft: 48,
    paddingRight: 12,
    borderRadius: 20,
  },
  techWork: {
    position: "absolute",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: baseColors.primary,
    borderRadius: 12,
    width: 110,
  },
});
