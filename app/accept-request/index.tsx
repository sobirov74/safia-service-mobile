import { allRequestMutation, getMasterRequest } from "@/api/all-requests";
import { getMe } from "@/api/me";
import { ConfirmModal } from "@/components/ConfirmModal";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import MastersOrderItem from "@/components/ui/MastersOrderItem";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import queryClient from "@/utils/query-client";
import { masterUrls } from "@/utils/spheres";
import { RequestStatus } from "@/utils/statuses";
import toast from "@/utils/toast";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const [modalVisible, setModalVisible] = useState(false);
  const { isPending, mutate } = allRequestMutation();
  const { id } = useLocalSearchParams<{
    id: string;
    request_num: string;
  }>();

  const { data: me } = getMe({ enabled: false });
  const master = me?.master?.at(0);
  const department_id = master?.department_id || "";
  const url = masterUrls[department_id]?.item_url!;

  const { data, isLoading, refetch } = getMasterRequest({
    enabled: !!department_id && !!id,
    url,
    id,
  });

  const handleAccept = () => {
    mutate(
      {
        status: RequestStatus.accepted,
        id: id!,
        url,
        master_id: master?.id,
        master_name: master?.name,
      },
      {
        onSuccess: (data) => {
          queryClient.removeQueries({
            queryKey: ["all-master-requests"],
          });
          queryClient.removeQueries({
            queryKey: ["all-my-requests-count"],
          });
          refetch();
          setModalVisible(false);
        },
        onError: (e) => {
          toast(e.message);
        },
      }
    );
  };

  return (
    <>
      <Loading visible={isLoading || isPending} />
      <MainHeader title={`${t("request")} №${data?.request_num}`} />

      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {data && (
            <MastersOrderItem
              departmentName={data.category?.name || ""}
              data={data}
              colorScheme={colorScheme}
              fullView
              navigateLabel={t("accept_request")}
              onNavigate={
                data?.status === RequestStatus.new
                  ? () => setModalVisible(true)
                  : undefined
              }
            />
          )}
        </View>
        <ConfirmModal
          visible={modalVisible}
          title={t("sure_to_accept")}
          confirmText={t("yes")}
          cancelText={t("no")}
          onConfirm={handleAccept}
          onCancel={() => setModalVisible(false)}
        />
      </PageContainer>
    </>
  );
}
