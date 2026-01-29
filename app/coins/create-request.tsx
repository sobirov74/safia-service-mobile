import { getDepartment } from "@/api/departments";
import CallingIcon from "@/assets/icons/calling.svg";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MainInput from "@/components/MainInput";
import Typography, { Weight } from "@/components/Typography";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import useAuthStore from "@/store/auth";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, View } from "react-native";

type NominalType = {
  amount: number;
  qnt: number;
  nominal: number;
  preview: string;
};

const nominals = [
  {
    amount: 200000,
    qnt: 2000,
    nominal: 100,
    preview: "200 000",
  },
  {
    amount: 200000,
    qnt: 1000,
    nominal: 200,
    preview: "200 000",
  },
  {
    amount: 500000,
    qnt: 1000,
    nominal: 500,
    preview: "500 000",
  },
  {
    amount: 500000,
    qnt: 500,
    nominal: 1000,
    preview: "500 000",
  },
];

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { branch } = useAuthStore();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const commentRef = useRef(null);
  const commentVal = useRef("");
  const [selectedNominal, setSelectedNominal] = useState<NominalType>();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data, isLoading: deptLoading } = getDepartment({ id, enabled: !!id });

  const handleRequest = () => {
    if (!selectedNominal?.nominal) toast(t("select_nominal"));
    else
      router.push({
        pathname: "/coins/preview",
        params: {
          branch_id: branch?.id!,
          branch_name: branch?.name!,
          country_id: branch?.country_id,
          description: commentVal.current,
          nominal: selectedNominal?.nominal,
          amount: selectedNominal?.qnt,
        },
      });
  };

  const renderComment = useMemo(() => {
    return (
      <MainInput
        label={t("comment_not_important")}
        placeholder={t("input")}
        multiline
        numberOfLines={4}
        forwardedRef={commentRef}
        style={{ height: 120, paddingVertical: 12 }}
        onChangeText={(e) => (commentVal.current = e)}
      />
    );
  }, [commentVal.current]);

  if (deptLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={t("create_order")}
        rightChild={
          <Pressable
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
            onPress={() =>
              Linking.openURL(`tel:${data?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`),
              )
            }
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer>
        <View
          style={[
            styles.block,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <Typography weight={Weight.bold} style={{ marginBottom: 8 }}>
            {t("select_nominal")}
          </Typography>
          <View style={styles.items}>
            {nominals.map((item) => (
              <View
                key={item.nominal}
                style={[
                  styles.item,
                  {
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                  },
                ]}
              >
                <Typography>{item.preview} UZS</Typography>
                <Typography
                  type="secondary"
                  style={{ marginTop: 4, marginBottom: 12 }}
                >
                  {t("nominal_descr")
                    .replace("{qnt}", `${item.qnt}`)
                    .replace("{nominal}", `${item.nominal}`)}
                </Typography>

                <MainButton
                  textStyle={
                    selectedNominal?.nominal === item.nominal && {
                      color: baseColors.primary,
                    }
                  }
                  variant="tertiary"
                  onPress={() => setSelectedNominal(item)}
                  title={
                    selectedNominal?.nominal === item.nominal
                      ? t("selected")
                      : t("to_select")
                  }
                />
              </View>
            ))}
          </View>
        </View>

        <View
          style={[
            styles.block,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          {renderComment}
        </View>
      </PageContainer>
      <View
        style={{
          padding: 16,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          ...blockShadow,
        }}
      >
        <MainButton size="large" title={t("to_next")} onPress={handleRequest} />
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({
  middleBlock: {
    padding: 8,
    borderRadius: 16,

    alignItems: "flex-start",
    alignSelf: "flex-start",
    height: 40,
    width: 40,
    position: "relative",
  },
  block: {
    padding: 16,
    borderRadius: 20,
    marginTop: 12,
  },
  item: {
    borderRadius: 20,
    padding: 12,
    width: "47%",
  },
  items: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
  },
});
