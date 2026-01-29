import { getAllMyRequests } from "@/api/all-requests";
import { getMe } from "@/api/me";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import ListOrderItem from "@/components/ui/ListOrderItem";
import WhiteContainer from "@/components/WhiteContainer";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useFocusedEffect } from "@/hooks/useFocusedEffect";
import queryClient from "@/utils/query-client";
import spheres, { SphereType } from "@/utils/spheres";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { RefreshControl, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

const Page = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [selectedSphere, $selectedSphere] = useState<SphereType>(spheres[0]);
  const [is_active, $is_active] = useState(1);
  const { data: me } = getMe({});

  const { data, isLoading, refetch, isRefetching } = getAllMyRequests({
    url: selectedSphere?.url!,
    enabled: !!selectedSphere?.url,
    is_active,
    ...(!!me?.id &&
      selectedSphere.url === "/video-revision/training-requests/" && {
        created_by: me?.id,
      }),
  });

  const handleSelectSphere = (e: SphereType) => {
    $selectedSphere(e);
  };

  useFocusedEffect(() => {
    return () => {
      queryClient.removeQueries({ queryKey: ["all-my-requests"] });
    };
  }, []);

  useEffect(() => {
    $selectedSphere(spheres[0]);
  }, []);

  return (
    <>
      <Loading visible={isLoading} />
      <MainHeader title={t("my_requests")} />

      <PageContainer hasFlatlist>
        <View
          style={{
            paddingTop: 8,
            paddingBottom: 20,
            paddingHorizontal: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <View style={{ gap: 12, flexDirection: "row" }}>
            <MainButton
              style={{ flex: 1 }}
              textStyle={{
                color:
                  !isDark && !is_active ? baseColors.black : baseColors.white,
              }}
              onPress={() => $is_active(1)}
              title={t("actives")}
              variant={!!is_active ? "primary" : "secondary"}
            />
            <MainButton
              style={{ flex: 1 }}
              textStyle={{
                color:
                  !isDark && !!is_active ? baseColors.black : baseColors.white,
              }}
              onPress={() => $is_active(0)}
              variant={!is_active ? "primary" : "secondary"}
              title={t("all")}
            />
          </View>

          <FlatList
            horizontal
            style={{ marginTop: 12 }}
            showsHorizontalScrollIndicator={false}
            data={spheres}
            keyExtractor={(_, idx) => `${idx}`}
            renderItem={({ item }) => (
              <MainButton
                variant={
                  selectedSphere.value === item.value ? "primary" : "secondary"
                }
                title={t(item.label)}
                onPress={() => handleSelectSphere(item)}
                style={{ marginRight: 12, paddingVertical: 2 }}
              />
            )}
          />
        </View>

        <WhiteContainer style={{ flex: 1 }}>
          <FlatList
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
            }
            data={data?.items}
            style={{ paddingBottom: 50, flex: 1, height: "100%" }}
            contentContainerStyle={
              !data?.items?.length && {
                height: "100%",
              }
            }
            ListEmptyComponent={<EmptyList label={t("anything_yet")} />}
            renderItem={({ item }) => (
              <ListOrderItem
                colorScheme={colorScheme}
                onNavigate={() =>
                  router.push(
                    `${selectedSphere?.page}/my-requests/${item.id}` as any,
                  )
                }
                data={{
                  ...item,
                  status: item?.status_code?.toString()
                    ? item?.status_code
                    : item?.status,
                }}
                departmentName={t(selectedSphere?.label || "")}
              />
            )}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default Page;
