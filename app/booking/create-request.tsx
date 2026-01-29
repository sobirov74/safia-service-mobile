import { useBookingOffices } from "@/api/booking";
import { getDepartment } from "@/api/departments";
import ArrowIcon from "@/assets/icons/arrow.svg";
import CallingIcon from "@/assets/icons/calling.svg";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import Typography, { Weight } from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { BookingOfficesRes } from "@/types/booking";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Linking, Pressable, StyleSheet, useColorScheme } from "react-native";
import { FlatList } from "react-native-gesture-handler";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const { data: department, isLoading: deptLoading } = getDepartment({ id });

  const { data, isLoading } = useBookingOffices({});

  const handleNavigate = (item: BookingOfficesRes) => {
    router.push({
      pathname: "/booking/[department]",
      params: { department: item.id, name: item.name },
    });
  };

  return (
    <>
      {(deptLoading || isLoading) && <Loading visible />}
      <MainHeader
        title={t("select_location")}
        rightChild={
          <Pressable
            style={[
              styles.middleBlock,
              blockShadow,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
            ]}
            onPress={() =>
              Linking.openURL(`tel:${department?.phone_number}`).catch((err) =>
                toast(`Could not open dialer: ${err}`)
              )
            }
          >
            <CallingIcon
              color={isDark ? baseColors.primary : baseColors.black}
            />
          </Pressable>
        }
      />

      <PageContainer hasFlatlist>
        <WhiteContainer>
          <Typography weight={Weight.bold}>{t("select_office")}</Typography>

          <FlatList
            data={data}
            keyExtractor={(e) => e.id}
            showsVerticalScrollIndicator={false}
            style={{ height: "50%" }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handleNavigate(item)}
                style={[
                  styles.categoryItem,
                  {
                    borderBottomColor: !isDark
                      ? baseColors.baseBg
                      : baseColors.black600,
                  },
                ]}
              >
                <Typography>{item.name}</Typography>
                <ArrowIcon />
              </Pressable>
            )}
          />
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
  categoryItem: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
    width: "100%",
    borderBottomWidth: 1,
  },
});
