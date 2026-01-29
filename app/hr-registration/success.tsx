import CopyIcon from "@/assets/icons/copy.svg";
import SafiaLogo from "@/assets/icons/safia-logo.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import Typography, { Weight } from "@/components/Typography";
import { whiteBlock } from "@/constants/blocks";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { dateMonthYear } from "@/utils/vars";
import dayjs from "dayjs";
import {
  Href,
  useLocalSearchParams,
  useNavigation,
  useRouter,
} from "expo-router";

import { useTranslation } from "react-i18next";
import { View } from "react-native";

import MainHeader from "@/components/Header";
import { blockShadow } from "@/constants/block-shadow";
import * as Clipboard from "expo-clipboard";
import { useCallback, useEffect, useRef } from "react";

const docsDescr = `Документы, необходимые при приёме на работу:

1. Паспорт(прописка) - ID карта(выписка с местожительства);
2. Трудовая книжка (если есть в бумажном виде);
3. Выписка с электронной трудовой книжки заверенная печатью и подписью от последнего места работы;
4. Диплом об окончании учебного учреждения (аттестат об окончании средне-общего образования). Студентам справка с места учёбы.
5. Военный билет (для лиц старше 27 лет) или приписное свидетельство (до 27 лет, если не служил)
6. ИНН (если имеется обязательно) 
7. ИНПС (открывается в ХАЛК БАНКЕ) 
8. Фото 3х4 – 4 шт. (на белом фоне в классическом виде)`;

const Page = () => {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const { request_num, meet_time } = useLocalSearchParams<{
    request_num: string;
    meet_time: string;
  }>();
  const isDark = colorScheme === "dark";
  const router = useRouter();
  const navigation = useNavigation();
  const isButtonNavRef = useRef(false);

  const handleNavigate = useCallback(
    (path: string) => {
      isButtonNavRef.current = true;
      router.dismissTo(path as Href);
    },
    [router]
  );

  const copyToClipboard = () => {
    Clipboard.setStringAsync(docsDescr);
    // give feedback:
  };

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
      <PageContainer>
        <View
          style={[
            whiteBlock,
            {
              backgroundColor: isDark ? baseColors.black : baseColors.white,
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              marginTop: 8,
              paddingBottom: 50,
            },
          ]}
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
          <Typography>
            {t("registering_date")}: {dayjs(meet_time).format(dateMonthYear)}
          </Typography>

          <View
            style={{
              borderRadius: 20,
              padding: 12,
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
            }}
          >
            <Typography weight={Weight.bold} style={{ marginBottom: 4 }}>
              Документы, необходимые при приёме на работу:
            </Typography>

            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              1. Паспорт(прописка) - ID карта(выписка с местожительства);
            </Typography>
            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              2. Трудовая книжка (если есть в бумажном виде);
            </Typography>
            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              3. Выписка с электронной трудовой книжки заверенная печатью и
              подписью от последнего места работы;
            </Typography>
            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              4. Диплом об окончании учебного учреждения (аттестат об окончании
              средне-общего образования). Студентам справка с места учёбы.
            </Typography>
            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              5. Военный билет (для лиц старше 27 лет) или приписное
              свидетельство (до 27 лет, если не служил)
            </Typography>
            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              6. ИНН (если имеется обязательно)
            </Typography>
            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              7. ИНПС (открывается в ХАЛК БАНКЕ)
            </Typography>
            <Typography
              style={{
                paddingVertical: 8,
                borderBottomColor: Colors[colorScheme || "light"].border,
                borderBottomWidth: 1,
              }}
            >
              8. Фото 3х4 – 4 шт. (на белом фоне в классическом виде)
            </Typography>

            <MainButton
              onPress={copyToClipboard}
              variant="tertiary"
              title={t("copy")}
              icon={<CopyIcon />}
              iconPosition="right"
            />
          </View>
        </View>
      </PageContainer>
      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          position: "absolute",
          bottom: 0,
          right: 0,
          left: 0,
          ...blockShadow,
        }}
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
