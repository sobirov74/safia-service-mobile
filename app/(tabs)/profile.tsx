import { getMe } from "@/api/me";
import { getVersion } from "@/api/version-check";
import AppStoreIcon from "@/assets/icons/apple.svg";
import ArrowIcon from "@/assets/icons/arrow.svg";
import GooglePlayIcon from "@/assets/icons/google-play.svg";
import LogoutIcon from "@/assets/icons/logout.svg";
import MoonDarkIcon from "@/assets/icons/moon-dark.svg";
import MoonIcon from "@/assets/icons/moon.svg";
import Profile1 from "@/assets/icons/profile1.svg";
import Profile2 from "@/assets/icons/profile2.svg";
import Profile3 from "@/assets/icons/profile3.svg";
import Profile4 from "@/assets/icons/profile4.svg";
import Profile5 from "@/assets/icons/profile5.svg";
import SunDarkIcon from "@/assets/icons/sun-dark.svg";
import SunIcon from "@/assets/icons/sun.svg";
import { BaseImage } from "@/components/BaseImage";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { ConfirmModal } from "@/components/ConfirmModal";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import HeaderWithBranch from "@/components/HeaderWithBranch";
import MyBottomSheet from "@/components/MyBottomSheet";
import { RadioButton } from "@/components/RadioButton";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import useAuthStore from "@/store/auth";
import { Languages, useLangStore } from "@/store/lang";
import { useThemeStore } from "@/store/theme";
import { lang } from "@/utils/languages";
import queryClient from "@/utils/query-client";
import toast from "@/utils/toast";
import { shareAndroidLink, shareIosLink } from "@/utils/vars";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useCallback, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  Share,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";

export default function Page() {
  const { t, i18n } = useTranslation();
  const colorScheme = useColorScheme();
  const { logoutHandler } = useAuthStore();
  const { toggleTheme } = useThemeStore();
  const { lang: systemLang, toggleLang } = useLangStore();

  const { data: version } = getVersion({});

  const { data } = getMe({});
  const isMaster = !!data?.master?.length;

  const isDark = colorScheme === "dark";
  const Sun = isDark ? SunDarkIcon : SunIcon;

  const Moon = isDark ? MoonDarkIcon : MoonIcon;
  const sheetRef = useRef<BottomSheetModal>(null);
  const currentLang =
    lang.find((item) => item.value === systemLang) || lang.at(0);
  const LangIcon = currentLang?.Icon;

  const [modalVisible, setModalVisible] = useState(false);

  const handleLogout = useCallback(() => {
    logoutHandler();
    setModalVisible(false);
    queryClient.removeQueries({ queryKey: ["me"], exact: true });
  }, [logoutHandler, setModalVisible, queryClient]);

  const handleLang = (val: string) => {
    handleCloseModal();
    toggleLang(val as Languages);
    i18n?.changeLanguage(val);
  };

  const handlePresentModalPress = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const shareAppUrl = async (url?: string) => {
    try {
      const result = await Share.share({
        message: t("share_app"),
        url, // (iOS only) A URL to share
        title: "Check this out!", // (Android only) A title for the share dialog
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // Shared with activity type of result.activityType
          toast(`Shared with activity type: ${result.activityType}`);
        }
      } else if (result.action === Share.dismissedAction) {
        // Dismissed
        toast("Share dialog dismissed");
      }
    } catch (error: any) {
      // Handle potential errors (e.g., if the share dialog can't be opened)
      toast(JSON.stringify(`${error?.message}`));
    }
  };

  const renderHeader = useMemo(() => {
    return !isMaster ? (
      <HeaderWithBranch>
        <MainButton
          onPress={() => setModalVisible(true)}
          style={[
            blockShadow,
            styles.headerBranch,
            {
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
            },
          ]}
          title={
            <LogoutIcon
              style={{ borderRadius: 50, overflow: "hidden" }}
              color={!isDark ? baseColors.black800 : baseColors.white}
            />
          }
        />
      </HeaderWithBranch>
    ) : (
      <MainHeader
        hasBackBtn={false}
        title={t("profile")}
        leftChild={<View />}
        rightChild={
          <MainButton
            onPress={() => setModalVisible(true)}
            style={[
              blockShadow,
              styles.headerBranch,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
            ]}
            title={
              <LogoutIcon
                style={{ borderRadius: 50, overflow: "hidden" }}
                color={!isDark ? baseColors.black800 : baseColors.white}
              />
            }
          />
        }
      />
    );
  }, [isMaster, isDark]);

  const renderLanguage = useMemo(() => {
    return (
      <WhiteContainer>
        <Typography weight={Weight.bold}>{t("select_language")}</Typography>
        <Pressable
          onPress={handlePresentModalPress}
          style={[
            styles.pressable,
            {
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            },
          ]}
        >
          <View style={styles.langBox}>
            <View style={styles.langBlock}>
              <View
                style={[
                  styles.langIconBox,
                  blockShadow,
                  {
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.white,
                  },
                ]}
              >
                {LangIcon && (
                  <View style={styles.langIconBlock}>
                    <LangIcon style={styles.langIcon} />
                  </View>
                )}
              </View>

              <Typography style={{ maxWidth: 200 }}>
                {currentLang?.label}
              </Typography>
            </View>
            <ArrowIcon color={baseColors.primary} />
          </View>
        </Pressable>
      </WhiteContainer>
    );
  }, [currentLang, isDark]);

  const renderTheme = useMemo(() => {
    return (
      <WhiteContainer>
        <Typography weight={Weight.bold}>{t("app_theme")}</Typography>
        <Pressable
          style={[
            styles.pressable,
            {
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              justifyContent: "space-between",
            },
          ]}
        >
          <View style={styles.langBlock}>
            <Typography style={{ maxWidth: 200 }}>
              {isDark ? t("dark") : t("light")}
            </Typography>
          </View>
          <View
            style={[
              blockShadow,
              {
                padding: 8,
                flexDirection: "row",
                borderRadius: 16,
                backgroundColor: isDark ? baseColors.black : baseColors.white,
              },
            ]}
          >
            <Pressable
              style={styles.themeBtn}
              onPress={() => toggleTheme("light")}
            >
              <Sun />
            </Pressable>
            <Pressable
              style={{ paddingHorizontal: 12 }}
              onPress={() => toggleTheme("dark")}
            >
              <Moon />
            </Pressable>
          </View>
        </Pressable>
      </WhiteContainer>
    );
  }, [isDark, systemLang]);

  const renderBottomSheet = useMemo(() => {
    return (
      <MyBottomSheet sheetRef={sheetRef}>
        <BottomSheetHeader
          label={t("select_language")}
          onClose={handleCloseModal}
        />
        <View
          style={{
            width: "100%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            padding: 16,
            borderRadius: 20,
          }}
        >
          <FlatList
            data={lang}
            keyExtractor={(item) => item.label}
            renderItem={({ item: { Icon, ...item } }) => (
              <Pressable
                onPress={() => handleLang(item.value)}
                style={[
                  styles.pressable,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <View style={styles.langBottom}>
                  <Icon style={{ width: 32, height: 32 }} />
                </View>
                <RadioButton
                  value={item.value}
                  style={[
                    styles.langRadio,
                    {
                      borderBottomColor: isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                    },
                  ]}
                  backgroundColor={isDark ? baseColors.black600 : "#EFEEEA"}
                  // color={baseColors.primary}
                  label={item.label}
                  onPress={(e) => handleLang(e as Languages)}
                  selected={systemLang === item.value}
                />
              </Pressable>
            )}
          />
        </View>
      </MyBottomSheet>
    );
  }, [isDark, systemLang]);

  return (
    <PageContainer hasFlatlist>
      <View style={styles.box}>
        <View style={{ flex: 1 }}>
          {renderHeader}

          <WhiteContainer>
            <View style={styles.avaContainer}>
              <Profile1 style={styles.profile1} />
              <Profile2 style={styles.profile2} />
              <Profile3 style={styles.profile3} />
              <Profile4 style={styles.profile4} />
              <Profile5 style={styles.profile5} />
              <BaseImage
                source={""}
                alt="avatar"
                style={{
                  height: 50,
                  width: 50,
                  borderRadius: 40,
                  backgroundColor: Colors[colorScheme || "light"].textGray,
                }}
              />

              <View
                style={{
                  marginLeft: 12,
                  flex: 1,
                }}
              >
                <Typography
                  weight={Weight.bold}
                  style={{
                    fontSize: 20,
                    flex: 1,
                  }}
                  numberOfLines={1}
                >
                  {data?.full_name || "no-name"}
                </Typography>
                <Typography
                  type="secondary"
                  style={{ marginTop: 4, flex: 1 }}
                  numberOfLines={1}
                >
                  {data?.username || "no-username"}
                </Typography>
              </View>
            </View>

            <View style={{ flexDirection: "row", gap: 12 }}>
              <MainButton
                title={data?.role?.name || "test role"}
                variant="primary"
                style={{ marginTop: 16, flex: 1 }}
                textStyle={{ textAlign: "center" }}
                onPress={() => null}
                size="small"
              />

              <MainButton
                title={
                  data?.role?.country_role?.at(0)?.country?.name || "Uzbekistan"
                }
                variant="primary"
                style={{ marginTop: 16, flex: 1, backgroundColor: "#A77C69C4" }}
                onPress={() => null}
                size="small"
              />
            </View>
          </WhiteContainer>

          {renderLanguage}

          {renderTheme}

          {/* {renderLogout} */}
          {renderBottomSheet}

          <View style={{ flex: 1 }}>
            <Typography
              style={{ fontSize: 12, textAlign: "center", marginTop: 8 }}
              type="secondary"
            >
              {t("version_app")} {process.env.EXPO_PUBLIC_APP_VERSION}
            </Typography>
          </View>
        </View>
        <View>
          <View style={{ marginBottom: 16, paddingHorizontal: 16 }}>
            <Typography>{t("share_app")}</Typography>
            <View style={styles.shareBlock}>
              <Pressable
                onPress={() =>
                  shareAppUrl(version?.update_url_android || shareAndroidLink)
                }
                style={{
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.white,
                  ...styles.shareBtn,
                }}
              >
                <GooglePlayIcon />
                <View>
                  <Typography style={{ fontSize: 12 }}>
                    {t("download_from")}
                  </Typography>
                  <Typography weight={Weight.bold}>Google Play</Typography>
                </View>
              </Pressable>
              <Pressable
                onPress={() =>
                  shareAppUrl(version?.update_url_ios || shareIosLink)
                }
                style={[
                  styles.shareBtn,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.white,
                  },
                ]}
              >
                <AppStoreIcon />
                <View>
                  <Typography style={{ fontSize: 12 }}>
                    {t("download_from")}
                  </Typography>
                  <Typography weight={Weight.bold}>App Store</Typography>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
        <ConfirmModal
          visible={modalVisible}
          title={t("want_leave")}
          confirmText={t("yes")}
          cancelText={t("no")}
          onConfirm={handleLogout}
          onCancel={() => setModalVisible(false)}
        />
      </View>
    </PageContainer>
  );
}

export const styles = StyleSheet.create({
  langRadio: {
    flex: 1,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  langBottom: {
    width: 32,
    height: 32,
    borderRadius: 50,
    overflow: "hidden",
    backgroundColor: "green",
    padding: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  themeBtn: {
    paddingHorizontal: 12,
    borderRightColor: "#EFEEEA",
    borderRightWidth: 1,
  },
  langBlock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  langIconBox: {
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    height: 40,
    overflow: "hidden",
    width: 40,
    padding: 8,
  },
  langIcon: { borderRadius: 50, overflow: "hidden" },
  langIconBlock: {
    width: 32,
    height: 32,
    borderRadius: 50,
    overflow: "hidden",
    backgroundColor: "green",
    padding: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  langBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    flex: 1,
    alignItems: "center",
  },
  headerBranch: {
    padding: 8,
    borderRadius: 16,
    alignItems: "center",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
  },
  box: {
    flex: 1,
    justifyContent: "space-between",
    height: "100%",
  },
  profile1: {
    position: "absolute",
    zIndex: 10,
    right: "40%",
    bottom: "-10%",
  },
  profile2: {
    position: "absolute",
    zIndex: 10,
    right: "30%",
    top: "-10%",
  },
  profile3: {
    position: "absolute",
    zIndex: 10,
    right: "20%",
    bottom: "-15%",
  },
  profile4: {
    position: "absolute",
    zIndex: 10,
    right: 20,
    top: "-5%",
  },
  profile5: {
    position: "absolute",
    zIndex: 10,
    right: 0,
    bottom: "-25%",
  },
  shareBlock: { flexDirection: "row", gap: 12 },
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
    justifyContent: "space-between",
    // flex: 1,
  },
  shareBtn: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 8,
    alignItems: "center",
    marginTop: 12,
    flex: 1,
  },
  avaContainer: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
});
