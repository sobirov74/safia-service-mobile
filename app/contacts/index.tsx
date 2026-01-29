import RequestsIcon from "@/assets/icons/requests.svg";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { ContactType } from "@/types/contacts";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";

const Page = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const router = useRouter();

  return (
    <>
      <MainHeader title={t("contacts")} />
      <PageContainer>
        <WhiteContainer>
          <Pressable
            // key={idx}
            onPress={() =>
              router.push({
                pathname: "/contacts/[contact_type]",
                params: { contact_type: ContactType.managers },
              })
            }
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              borderRadius: 20,
              padding: 16,
              flex: 1,
            }}
          >
            <View
              style={[
                blockShadow,
                styles.iconBlock,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                },
              ]}
            >
              <RequestsIcon />
            </View>

            <Typography
              style={{ marginTop: 12, marginBottom: 4, textAlign: "center" }}
            >
              {t("managers")}
            </Typography>
            {/* <Typography type="secondary">{t(others.descr)}</Typography> */}
          </Pressable>

          <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
            <Pressable
              // key={idx}
              onPress={() =>
                router.push({
                  pathname: "/contacts/[contact_type]",
                  params: { contact_type: ContactType.factory_uchtepa },
                })
              }
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                borderRadius: 20,
                padding: 16,
                flex: 1,
              }}
            >
              <View
                style={[
                  blockShadow,
                  styles.iconBlock,
                  {
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.white,
                  },
                ]}
              >
                <RequestsIcon />
              </View>

              <Typography
                style={{ marginTop: 12, marginBottom: 4, textAlign: "center" }}
              >
                {t(ContactType.factory_uchtepa)}
              </Typography>
              {/* <Typography type="secondary">{t(others.descr)}</Typography> */}
            </Pressable>
            <Pressable
              // key={idx}
              onPress={() =>
                router.push({
                  pathname: "/contacts/[contact_type]",
                  params: { contact_type: ContactType.zenit_office },
                })
              }
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                borderRadius: 20,
                padding: 16,
                flex: 1,
              }}
            >
              <View
                style={[
                  blockShadow,
                  styles.iconBlock,
                  {
                    backgroundColor: isDark
                      ? baseColors.black800
                      : baseColors.white,
                  },
                ]}
              >
                <RequestsIcon />
              </View>

              <Typography
                style={{ marginTop: 12, marginBottom: 4, textAlign: "center" }}
              >
                {t(ContactType.zenit_office)}
              </Typography>
            </Pressable>
          </View>

          <Pressable
            // key={idx}
            onPress={() =>
              router.push({
                pathname: "/contacts/[contact_type]",
                params: { contact_type: ContactType.colleagues },
              })
            }
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
              borderRadius: 20,
              padding: 16,
              flex: 1,
              marginTop: 12,
            }}
          >
            <View
              style={[
                blockShadow,
                styles.iconBlock,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                },
              ]}
            >
              <RequestsIcon />
            </View>

            <Typography
              style={{ marginTop: 12, marginBottom: 4, textAlign: "center" }}
            >
              {t(ContactType.colleagues)}
            </Typography>
          </Pressable>
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

const styles = StyleSheet.create({
  iconBlock: {
    padding: 8,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    height: 50,
    width: 50,
  },
});

export default Page;
