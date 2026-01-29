import { loginMutation } from "@/api/auth";
import { getMe } from "@/api/me";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainInput from "@/components/MainInput";
import Typography, { Weight } from "@/components/Typography";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { BaseError } from "@/types/base";
import { Stack, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

const Login = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { loginHandler, token } = useAuthStore();
  const colorScheme = useColorScheme();
  const { mutate, isPending } = loginMutation();
  const [error, $error] = useState(false);
  const { data, isLoading } = getMe({ enabled: !!token });
  const usernameRef = useRef(null);
  const usernameVal = useRef("");
  const passwordRef = useRef(null);
  const passwordVal = useRef("");
  const isDark = colorScheme === "dark";

  const onSubmit = () => {
    mutate(
      { username: usernameVal.current?.trim(), password: passwordVal.current },
      {
        onSuccess: (data) => {
          if (data.access_token && data.refresh_token) {
            loginHandler({
              token: data.access_token,
              refresh_token: data.refresh_token,
            });
          }
          if (error) $error(false);
        },
        onError: (e: BaseError) => {
          $error(true);
        },
      }
    );
  };

  useEffect(() => {
    if (token && !!data) {
      if (!!data?.master?.length) router.dismissTo("/(tabs)/home-masters");
      else router.dismissTo("/(tabs)");
    }
  }, [token, data]);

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
            label={t("login")}
            placeholder={t("input")}
            forwardedRef={usernameRef}
            onChangeText={(e) => (usernameVal.current = e)}
          />
        </View>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <MainInput
            label={t("password")}
            placeholder={t("input")}
            forwardedRef={passwordRef}
            onChangeText={(e) => (passwordVal.current = e)}
            secureTextEntry
          />
        </View>
        <Pressable onPress={() => router.replace("/login/phone-auth")}>
          <Typography
            style={[
              styles.link,
              { color: Colors[colorScheme || "light"].link },
            ]}
          >
            {t("login_by_phone")}
          </Typography>
        </Pressable>

        {error && (
          <View style={{ backgroundColor: baseColors.white }}>
            <Typography
              style={{ color: Colors[colorScheme || "light"].danger }}
            >
              {"Неправильное имя пользователя или пароль."}
            </Typography>
          </View>
        )}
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
          loading={isPending || isLoading}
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
    marginTop: 15,
  },
});
