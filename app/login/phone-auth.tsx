import { loginByPhoneMutation } from "@/api/auth";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainInput from "@/components/MainInput";
import Typography, { Weight } from "@/components/Typography";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { BaseError } from "@/types/base";
import toast from "@/utils/toast";
import { Stack, useRouter } from "expo-router";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

const Login = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const router = useRouter();
  const { mutate, isPending } = loginByPhoneMutation();
  const inputRef = useRef(null);
  const phoneVal = useRef("998");

  const isDark = colorScheme === "dark";

  const onSubmit = () => {
    const phone = phoneVal.current;
    mutate(
      { phone },
      {
        onSuccess: (data) => {
          if (data.success)
            router.replace({
              pathname: "/login/confirm",
              params: { code: data.code, phone },
            });
        },
        onError: (e: BaseError) => {
          toast(e?.response?.data?.detail || "");
        },
      }
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerBackVisible: false,
          headerTitle: () => (
            <Typography style={{ textAlign: "center" }} weight={Weight.bold}>
              {t("enter")}
            </Typography>
          ),
          headerStyle: {
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          },
          headerShown: true, // you can also hide it
          headerBackButtonDisplayMode: "minimal",
        }}
      />

      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <MainInput
            label={t("phone_number")}
            placeholder={t("input")}
            keyboardType="numeric"
            inputMode="tel"
            defaultValue="998"
            forwardedRef={inputRef}
            onChangeText={(t) => (phoneVal.current = t)}
          />
        </View>

        <Pressable onPress={() => router.dismissTo("/login")}>
          <Typography
            style={[
              styles.link,
              { color: Colors[colorScheme || "light"].link },
            ]}
          >
            {t("login_by_pass")}
          </Typography>
        </Pressable>
      </PageContainer>

      <View
        style={{
          padding: 16,
          borderRadius: 20,
          marginTop: 12,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
        }}
      >
        <MainButton
          size="large"
          loading={isPending}
          title={t("to_enter")}
          onPress={onSubmit}
        />
      </View>
    </>
  );
};

export default Login;
const styles = StyleSheet.create({
  link: {
    textDecorationStyle: "solid",
    textAlign: "center",
    marginTop: 20,
  },
});
