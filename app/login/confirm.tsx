import { loginByPhoneVerifyMutation } from "@/api/auth";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import MainInput from "@/components/MainInput";
import Typography from "@/components/Typography";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import { BaseError } from "@/types/base";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";

const Login = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const { phone, code } = useLocalSearchParams<{
    phone: string;
    code: string;
  }>();

  const router = useRouter();
  const [error, $error] = useState(false);
  const { mutate, isPending } = loginByPhoneVerifyMutation();
  const inputRef = useRef(null);
  const codeVal = useRef("");
  const { loginHandler } = useAuthStore();

  if (code) codeVal.current = code;

  const isDark = colorScheme === "dark";

  const onSubmit = () => {
    const code = codeVal.current;
    mutate(
      { phone, code },
      {
        onSuccess: (data) => {
          if (data.access_token && data.refresh_token) {
            loginHandler({
              token: data.access_token,
              refresh_token: data.refresh_token,
            });
            router.dismissTo("/(tabs)");
          }
          if (error) $error(false);
        },
        onError: (e: BaseError) => {
          $error(true);
          toast(e?.response?.data?.detail || "");
        },
      }
    );
  };

  return (
    <>
      <MainHeader title={t("enter")} hasBackBtn={false} />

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
            label={t("sms_code")}
            placeholder={t("input")}
            keyboardType="numeric"
            inputMode="numeric"
            defaultValue={code || ""}
            forwardedRef={inputRef}
            onChangeText={(t) => (codeVal.current = t)}
          />
          {error && (
            <View style={{ backgroundColor: baseColors.white }}>
              <Typography
                style={{ color: Colors[colorScheme || "light"].danger }}
              >
                {t("incorrect_code")}
              </Typography>
            </View>
          )}
        </View>

        <Pressable onPress={() => router.replace("/login")}>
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
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          padding: 16,
          borderRadius: 20,
          marginTop: 12,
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
