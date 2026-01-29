import PlusIcon from "@/assets/icons/plus-circled.svg";
import SafiaLogo from "@/assets/icons/safia-logo.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { whiteBlock } from "@/constants/blocks";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useCallback, useEffect, useRef } from "react";

import { useTranslation } from "react-i18next";
import { View } from "react-native";

const Page = () => {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const { request_num, create_request_path, ...params } = useLocalSearchParams<{
    request_num: string;
    create_request_path: string;
    category_id: string;
    category_name: string;
  }>();

  const navigation = useNavigation();
  const isDark = colorScheme === "dark";
  const router = useRouter();
  const isButtonNavRef = useRef(false);

  const handleNavigate = useCallback(
    (path: string) => {
      isButtonNavRef.current = true;
      router.replace({ pathname: path as any, params });
    },
    [router]
  );

  useEffect(() => {
    const unsub = navigation.addListener("beforeRemove", (e) => {
      // If we triggered navigation from a button, allow it
      if (isButtonNavRef.current) {
        isButtonNavRef.current = false; // reset
        return;
      }
      e.preventDefault();
    });

    return unsub;
  }, [navigation]);

  return (
    <>
      <MainHeader title={t("request_accepted")} hasBackBtn={false} />

      <PageContainer
        hasFlatlist
        style={{
          ...whiteBlock,
          backgroundColor: isDark ? baseColors.black : baseColors.white,

          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          marginTop: 8,
        }}
      >
        <SafiaLogo
          color={isDark ? baseColors.textGray : baseColors.black}
          style={{ height: 50, width: 115 }}
        />
        <Typography
          weight={Weight.bold}
          style={{ marginTop: 8, marginBottom: 16 }}
        >
          {t("your_request_accepted")}
        </Typography>
        <Typography>
          № {t("requests")} {request_num}
        </Typography>

        <MainButton
          title={t("add_more")}
          variant="tertiary"
          style={[blockShadow, { width: "85%", marginTop: 20 }]}
          size="large"
          icon={<PlusIcon />}
          iconPosition="right"
          onPress={() => handleNavigate(create_request_path)}
        />
      </PageContainer>
      <View
        style={[
          {
            padding: 16,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            position: "absolute",
            bottom: 0,
            right: 0,
            left: 0,
          },
          blockShadow,
        ]}
      >
        <MainButton
          size="large"
          title={t("to_main")}
          onPress={() => handleNavigate("/(tabs)")}
        />
      </View>
    </>
  );
};

export default Page;
