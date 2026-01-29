import { getBranch, useYandexGeocoder } from "@/api/branches";
import CallingIcon from "@/assets/icons/calling.svg";
import TgIcon from "@/assets/icons/tg.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import { OpenMapBtn } from "@/components/OpenMapBtn";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import { AppleMaps, GoogleMaps } from "expo-maps";
import { AppleMapsMapType } from "expo-maps/build/apple/AppleMaps.types";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Linking,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";

type SearchParams = {
  id: string;
};

const SF_ZOOM = 12;

export default function DetailScreen() {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { id } = useLocalSearchParams<SearchParams>();
  const { data, isLoading } = getBranch({ id, enabled: !!id });

  const { data: geocode, isLoading: geocodeLoading } = useYandexGeocoder({
    geocode: [data?.longitude, data?.latitude],
    enabled: !!data?.longitude && !!data?.latitude,
  });

  const cameraPosition = useMemo(() => {
    return {
      coordinates: {
        latitude: Number(data?.latitude),
        longitude: Number(data?.longitude),
      },
      zoom: SF_ZOOM,
    };
  }, [data]);

  const markersApple = useMemo(() => {
    return [
      {
        coordinates: {
          latitude: Number(data?.latitude),
          longitude: Number(data?.longitude),
        },
        title: data?.name,
      },
    ];
  }, [data]);

  const markersAndroid = useMemo(() => {
    return {
      coordinates: {
        latitude: Number(data?.latitude),
        longitude: Number(data?.longitude),
      },
      zoom: SF_ZOOM,
      // tintColor: "#DE3033",
      // systemImage: "cup.and.saucer.fill",
    };
  }, [data]);

  return (
    <>
      {isLoading && <Loading visible />}
      <MainHeader title={data?.name} />

      <PageContainer hasFlatlist style={{ overflow: "visible" }}>
        <View style={styles.container}>
          {Platform.OS === "ios" ? (
            <AppleMaps.View
              style={StyleSheet.absoluteFill}
              cameraPosition={cameraPosition}
              properties={{
                isTrafficEnabled: false,
                mapType: AppleMapsMapType.STANDARD,
                selectionEnabled: true,
              }}
              markers={markersApple}
            />
          ) : Platform.OS === "android" ? (
            <GoogleMaps.View
              style={StyleSheet.absoluteFill}
              uiSettings={{
                compassEnabled: false,
                indoorLevelPickerEnabled: false,
                mapToolbarEnabled: false,
                myLocationButtonEnabled: false,
                zoomControlsEnabled: false,
              }}
              cameraPosition={markersAndroid}
              markers={markersApple}
            />
          ) : (
            <Typography>Maps are only available on Android and iOS</Typography>
          )}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            // maxHeight: "60%",
            // height: "100%",
            paddingBottom: 120,
            // backgroundColor: "red",
            // flex: 1,
          }}
          style={[
            styles.mainBlock,
            {
              backgroundColor: isDark ? baseColors.black : baseColors.white,
            },
          ]}
        >
          <Typography weight={Weight.bold} style={{ fontSize: 20 }}>
            {data?.name}
          </Typography>
          <Typography>{t("address")}</Typography>
          <Typography type="secondary">
            {geocodeLoading ? (
              <ActivityIndicator color={baseColors.primary} size="small" />
            ) : (
              [geocode?.district, geocode?.name].join(", ")
            )}
          </Typography>

          <View
            style={[
              styles.border,
              { borderColor: Colors[colorScheme || "light"].border },
            ]}
          />

          <Typography>{t("manager")}</Typography>
          <Typography type="secondary">
            {data?.upravlayushiy?.full_name || t("not_given")}
          </Typography>

          <View style={styles.btns}>
            {!!data?.upravlayushiy?.tg_username && (
              <MainButton
                style={[blockShadow, styles.btn]}
                size="medium"
                title={t("to_write")}
                icon={<TgIcon color={Colors[colorScheme || "light"].text} />}
                variant="tertiary"
                onPress={() =>
                  Linking.openURL(
                    `https://t.me/${data?.upravlayushiy?.tg_username}`,
                  ).catch((err) => toast(`Could not open dialer: ${err}`))
                }
              />
            )}
            {!!data?.upravlayushiy?.phone_number && (
              <MainButton
                style={[blockShadow, styles.btn]}
                icon={
                  <CallingIcon color={Colors[colorScheme || "light"].text} />
                }
                size="medium"
                title={t("to_call")}
                variant="tertiary"
                onPress={() =>
                  Linking.openURL(
                    `tel:${data?.upravlayushiy?.phone_number}`,
                  ).catch((err) => toast(`Could not open dialer: ${err}`))
                }
              />
            )}
          </View>
          <View
            style={[
              styles.border,
              { borderColor: Colors[colorScheme || "light"].border },
            ]}
          />

          <Typography>{t("territorial_manager")}</Typography>
          <Typography type="secondary">
            {data?.territorial_manager?.full_name || t("not_given")}
          </Typography>

          <View style={styles.btns}>
            {!!data?.territorial_manager?.tg_username && (
              <MainButton
                style={[blockShadow, styles.btn]}
                size="medium"
                title={t("to_write")}
                icon={<TgIcon color={Colors[colorScheme || "light"].text} />}
                variant="tertiary"
                onPress={() =>
                  Linking.openURL(
                    `https://t.me/${data?.territorial_manager?.tg_username}`,
                  ).catch((err) => toast(`Could not open dialer: ${err}`))
                }
              />
            )}
            {!!data?.territorial_manager?.phone_number && (
              <MainButton
                style={[blockShadow, styles.btn]}
                icon={
                  <CallingIcon color={Colors[colorScheme || "light"].text} />
                }
                size="medium"
                title={t("to_call")}
                variant="tertiary"
                onPress={() =>
                  Linking.openURL(
                    `tel:${data?.territorial_manager?.phone_number}`,
                  ).catch((err) => toast(`Could not open dialer: ${err}`))
                }
              />
            )}
          </View>

          <View
            style={[
              styles.border,
              { borderColor: Colors[colorScheme || "light"].border },
            ]}
          />

          <Typography>{t("working_hours")}</Typography>
          <Typography type="secondary">
            {data?.working_hours || t("not_given")}
          </Typography>

          <View
            style={[
              styles.border,
              { borderColor: Colors[colorScheme || "light"].border },
            ]}
          />
        </ScrollView>
      </PageContainer>

      <View
        style={[
          blockShadow,
          styles.bottom,
          {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <OpenMapBtn
          latitude={Number(data?.latitude)}
          longitude={Number(data?.longitude)}
          style={{ zIndex: 10 }}
        >
          <View style={styles.navigateBtn}>
            <Typography
              weight={Weight.bold}
              style={{ color: baseColors.white }}
            >
              {t("build_map")}
            </Typography>
          </View>
        </OpenMapBtn>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  bottom: { padding: 16, position: "absolute", bottom: 0, left: 0, right: 0 },
  btn: { flex: 1 },
  pressable: {
    borderRadius: 16,
    flexDirection: "row",
    padding: 12,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
    justifyContent: "space-between",
    flex: 1,
  },
  btns: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 12,
  },
  container: { flex: 1, height: "30%", width: "100%", minHeight: 300 },
  map: {
    width: "100%",
    height: "100%",
    zIndex: 999,
    backgroundColor: "red",
  },
  middleBlock: {
    padding: 8,
    borderRadius: 16,
    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
  mainBlock: {
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -50,
  },
  border: {
    borderBottomWidth: 1,
    width: "100%",
    height: 1,
    marginVertical: 12,
  },
  navigateBtn: {
    height: 55,
    borderRadius: 16,
    backgroundColor: baseColors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});
