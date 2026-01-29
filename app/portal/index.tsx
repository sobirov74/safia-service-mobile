import { getMe } from "@/api/me";
import { usePortalMutation } from "@/api/portal";
import InfoIcon from "@/assets/icons/info.svg";
import { BaseImage } from "@/components/BaseImage";
import BottomSheetHeader from "@/components/BottomSheetHeader";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MainTextArea from "@/components/MainTextArea";
import MyBottomSheet from "@/components/MyBottomSheet";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { BaseError } from "@/types/base";
import toast from "@/utils/toast";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import React, { useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const inputRef = useRef(null);
  const inputVal = useRef("");
  const sheetRef = useRef<BottomSheetModal>(null);

  const { data: me } = getMe({});

  const { mutate, isPending } = usePortalMutation();

  const handleCloseModal = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const handleOpenModal = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleRequest = () => {
    mutate(
      {
        phone_number: me?.phone_number,
        user_id: me?.id,
        full_name: me?.full_name || "",
        body: inputVal.current,
      },
      {
        onSuccess: () => {
          toast(t("successfully_sent"));
          router.back();
          inputVal.current = "";
        },
        onError: (e: BaseError) => {
          toast(e.response?.data?.detail || e.message);
        },
      }
    );
  };
  return (
    <>
      <Loading visible={isPending} />
      <MainHeader
        title={t("portal_reviews")}
        rightChild={
          <Pressable
            onPress={handleOpenModal}
            style={[
              blockShadow,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
              styles.history,
            ]}
          >
            <InfoIcon color={isDark ? baseColors.white : baseColors.black} />
          </Pressable>
        }
      />

      <MyBottomSheet snapPoints={["70%", "70%"]} sheetRef={sheetRef} hasScroll>
        <BottomSheetHeader label={t("info")} onClose={handleCloseModal} />

        <WhiteContainer>
          <BaseImage
            source={require("@/assets/images/portal.png")}
            style={{ height: 177, width: "100%", marginBottom: 12 }}
          />

          <Typography>
            🇺🇿 Murojaatlar portali — xodimlarning kompaniya Direktori Mirsaid
            Samugjonov bilan to‘g‘ridan-to‘g‘ri ochiq muloqot qilish
            imkoniyatidir. Bu yerda siz rahbariyat e’tiborini talab qiladi, deb
            hisoblagan muhim masalalar, takliflar yoki fikr-mulohazalaringizni
            bildirishingiz mumkin. Barcha murojaatlar shaxsiy hisoblanadi va
            ishonchli axborot manbai sifatida ko‘rib chiqiladi. Iltimos,
            fikrlaringizni hurmat bilan va mazmunli tarzda bayon qiling — bu har
            bir murojaatni diqqat bilan va samarali ko‘rib chiqishga yordam
            beradi. Har bir murojaatingiz biz uchun muhim.
          </Typography>

          <View
            style={{
              borderWidth: 1,
              borderColor: Colors[colorScheme || "light"].border,
              marginVertical: 20,
            }}
          />

          <Typography>
            🇷🇺 Портал обращений - это открытый канал прямого обращения
            сотрудников к Директору компании Мирсаиду Самугжонову. Здесь вы
            можете поделиться важными вопросами, предложениями или обратной
            связью, которые, по вашему мнению, требуют внимания на уровне
            руководства. Все обращения являются персональными и рассматриваются
            как достоверный источник информации. Просим излагать мысли
            уважительно и по существу — это помогает более внимательно и
            эффективно рассматривать каждое обращение. Каждое ваше обращение
            важно для нас
          </Typography>
        </WhiteContainer>
      </MyBottomSheet>

      <PageContainer hasFlatlist>
        <WhiteContainer style={{ height: "100%" }}>
          <MainTextArea
            placeholder={t("input")}
            btnStyle={{ bottom: 250 }}
            forwardedRef={inputRef}
            onChangeText={(e) => (inputVal.current = e)}
          />
        </WhiteContainer>
      </PageContainer>

      <View
        style={[
          blockShadow,
          {
            padding: 16,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
        ]}
      >
        <MainButton size="large" title={t("approve")} onPress={handleRequest} />
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  history: {
    padding: 8,
    borderRadius: 16,

    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
});
