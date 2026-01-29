import { getVersion } from "@/api/version-check";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BackHandler, Linking, Platform } from "react-native";
import { ConfirmModal } from "../ConfirmModal";
import Loading from "../Loader";

const appVersion = process.env.EXPO_PUBLIC_APP_VERSION;

const UpdateWarnModal = () => {
  const { t } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);

  const { data, isLoading } = getVersion({});

  const toggleModal = () => setModalVisible((prev) => !prev);

  const handleConfirm = async () => {
    if (Platform.OS === "android" && !!data?.update_url_android)
      await Linking.openURL(data?.update_url_android);
    else if (Platform.OS === "ios" && !!data?.update_url_ios)
      await Linking.openURL(data?.update_url_ios);
  };

  const handleClose = () => {
    if (data?.force_update && Platform.OS === "android") BackHandler.exitApp();
    else toggleModal();
  };

  useEffect(() => {
    if (!!data?.version && appVersion !== data?.version) setModalVisible(true);
  }, [data?.version]);

  return (
    <>
      <Loading visible={isLoading} />
      <ConfirmModal
        visible={modalVisible}
        title={t("new_update")}
        confirmText={t("reload")}
        cancelText={t("later")}
        onConfirm={handleConfirm}
        onCancel={
          Platform.OS === "ios" && data?.force_update ? undefined : handleClose
        }
      />
    </>
  );
};

export default UpdateWarnModal;
