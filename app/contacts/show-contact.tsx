import CallingIcon from "@/assets/icons/calling.svg";
import CopyIcon from "@/assets/icons/copy.svg";
import TgIcon from "@/assets/icons/tg.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { Colors } from "@/constants/Colors";
import { ContactsRes, ContactType } from "@/types/contacts";
import toast from "@/utils/toast";
import * as Clipboard from "expo-clipboard";
import { useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  Linking,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

const ShowContacts = () => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();

  const { contact_type, data: dataJSon = "" } = useLocalSearchParams<{
    contact_type: ContactType;
    data: string;
  }>();

  const data = JSON.parse(dataJSon) as ContactsRes | undefined;

  const copyToClipboard = useCallback((text: string) => {
    Clipboard.setStringAsync(text);
    toast(t("copied"));
    // give feedback:
  }, []);

  return (
    <>
      <MainHeader title={t(contact_type)} />

      <PageContainer hasFlatlist>
        <WhiteContainer style={{ flex: 1, position: "relative" }}>
          <Typography>{data?.division?.name || t("not_given")}</Typography>
          <Typography
            type="secondary"
            style={{ textTransform: "capitalize", marginVertical: 16 }}
            numberOfLines={1}
          >
            {data?.name?.toLowerCase()}
          </Typography>

          <View style={styles.copyBlock}>
            <Typography>{data?.phone || t("not_given")}</Typography>
            {!!data?.phone && (
              <Pressable
                // style={styles.copyBtn}
                onPress={() => copyToClipboard(data.phone)}
              >
                <CopyIcon />
              </Pressable>
            )}
          </View>

          <View style={styles.btns}>
            {!!data?.username && (
              <MainButton
                style={[blockShadow, styles.btn]}
                size="medium"
                title={t("to_write")}
                icon={<TgIcon color={Colors[colorScheme || "light"].text} />}
                variant="tertiary"
                onPress={() =>
                  Linking.openURL(`https://t.me/${data?.username}`).catch(
                    (err) => toast(`Could not open dialer: ${err}`),
                  )
                }
              />
            )}
            {!!data?.phone && (
              <MainButton
                style={[blockShadow, styles.btn]}
                icon={
                  <CallingIcon color={Colors[colorScheme || "light"].text} />
                }
                size="medium"
                title={t("to_call")}
                variant="tertiary"
                onPress={() =>
                  Linking.openURL(`tel:${data?.phone}`).catch((err) =>
                    toast(`Could not open dialer: ${err}`),
                  )
                }
              />
            )}
          </View>
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default ShowContacts;

const styles = StyleSheet.create({
  copyBlock: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "center",
    gap: 16,
  },
  btn: { flex: 1 },
  btns: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 16,
  },
});
