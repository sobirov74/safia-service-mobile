import CallingIcon from "@/assets/icons/calling.svg";
import InfoIcon from "@/assets/icons/info.svg";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import {
  Linking,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

import { getDepartment } from "@/api/departments";
import { getMarketingDepartments } from "@/api/marketing";
import Loading from "@/components/Loader";
import Typography from "@/components/Typography";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { data: departments, isLoading } = getMarketingDepartments({
    is_active: 1,
  });

  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { data, isLoading: deptLoading } = getDepartment({ id });

  if (isLoading || deptLoading) return <Loading visible />;

  return (
    <>
      <MainHeader
        title={t("select_department")}
        rightChild={
          <Pressable
            onPress={() =>
              Linking.openURL(`tel:${data?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`),
              )
            }
            style={{
              backgroundColor: isDark ? baseColors.black600 : baseColors.white,
              ...styles.middleBlock,
              ...blockShadow,
            }}
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer>
        <WhiteContainer>
          {departments?.map((item) => (
            <Pressable
              key={item.id}
              style={{
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
                ...styles.pressable,
              }}
              onPress={() =>
                router.push({
                  pathname: `/marketing/select-details`,
                  params: {
                    department_id: item.id,
                    phone_number: data?.phone_number,
                    dept_name: data?.name,
                  },
                })
              }
            >
              <View
                style={{
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  ...styles.middleBlock,
                  ...blockShadow,
                }}
              >
                <InfoIcon
                  color={isDark ? baseColors.textGray : baseColors.black}
                />
              </View>

              <Typography>{item.name}</Typography>
            </Pressable>
          ))}
        </WhiteContainer>
      </PageContainer>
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
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 12,
    alignItems: "center",
    // justifyContent: "space-between",
    position: "relative",
    marginBottom: 12,
  },
});
