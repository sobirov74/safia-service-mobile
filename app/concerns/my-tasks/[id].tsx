import { concernTaskMutation, getMyConcernRequest } from "@/api/concerns";
import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import Loading from "@/components/Loader";
import OrderItem from "@/components/ui/OrderItem";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { BaseError } from "@/types/base";
import { ConcernStatus, ConcrenRequestTypes } from "@/types/concerns";
import queryClient from "@/utils/query-client";
import toast from "@/utils/toast";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

const showPassDown: any = {
  [ConcernStatus.ACTIVE]: true,
  [ConcernStatus.IN_PROGRESS]: true,
};

const showInProcess: any = {
  [ConcernStatus.ACTIVE]: true,
  // [ConcernStatus.IN_PROGRESS]: true,
};

const showFinish: any = {
  [ConcernStatus.ACTIVE]: true,
  [ConcernStatus.IN_PROGRESS]: true,
};

export default function DetailScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const { t } = useTranslation();
  const isDark = colorScheme === "dark";
  const { id } = useLocalSearchParams<{
    id: string;
    request_num: string;
  }>();

  const { data, isLoading, refetch } = getMyConcernRequest({ id });

  const { mutate, isPending } = concernTaskMutation();

  // const commentRef = useRef<any>(null);
  // const commentsVal = useRef<string>("");
  // const sheetRef = useRef<BottomSheetModal>(null);

  const handleTask = (status: ConcrenRequestTypes) => {
    mutate(
      { id, status },
      {
        onSuccess: () => {
          refetch();
          router.back();
          queryClient.removeQueries({ queryKey: ["concerns-my-requests"] });
        },
        onError: (e: BaseError) => toast(e.response?.data?.detail || e.message),
      }
    );
  };

  // const handlePresentModalPress = useCallback(() => {
  //   sheetRef.current?.present();
  //   commentRef.current?.focus();
  // }, []);

  // const handleCloseModal = useCallback(() => {
  //   sheetRef.current?.close();
  // }, []);

  return (
    <>
      <Loading visible={isLoading || isPending} />
      <MainHeader title={`${t("request")} №${data?.request_num}`} />

      {/* <MyBottomSheet sheetRef={sheetRef} snapPoints={["70%", "70%"]}>
        <BottomSheetHeader
          label={t("leave_comment")}
          onClose={handleCloseModal}
        />

        <View
          style={{
            ...whiteBlock,
            height: "90%",
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          <MainInput
            label={t("leave_comment")}
            placeholder={t("input")}
            multiline
            numberOfLines={4}
            forwardedRef={commentRef}
            onChangeText={(t) => (commentsVal.current = t)}
            style={{ height: 120, paddingVertical: 12 }}
          />
        </View>
        <View
          style={[
            styles.bottomBtn,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <MainButton
            size="large"
            loading={isPending}
            title={t("approve")}
            onPress={handleConfirm}
          />
        </View>
      </MyBottomSheet> */}

      <PageContainer>
        <View
          style={{
            padding: 16,
            borderRadius: 20,
            marginTop: 12,
            paddingBottom: 70,
            backgroundColor: isDark ? baseColors.black800 : baseColors.white,
          }}
        >
          {data && (
            <OrderItem
              departmentName={t("concerns")}
              data={{
                ...data,
                status: t(data.state?.toLowerCase()),
                file: data.files?.map((file_path) => ({ file_path })),
              }}
              colorScheme={colorScheme}
              fullView
            >
              <View style={styles.btnBlock}>
                {data?.state && showPassDown[data?.state] && (
                  <MainButton
                    size="small"
                    style={styles.wfl}
                    title={t("pass_down")}
                    onPress={() => handleTask(ConcrenRequestTypes.pass_down)}
                  />
                )}
                {data?.state && showPassDown[data?.state] && (
                  <MainButton
                    size="small"
                    variant="secondary"
                    textStyle={{ color: baseColors.white }}
                    style={[
                      styles.wfl,
                      { backgroundColor: baseColors.success },
                    ]}
                    title={t("pass_on")}
                    onPress={() => handleTask(ConcrenRequestTypes.pass_on)}
                  />
                )}
                {data?.state && showInProcess[data?.state] && (
                  <MainButton
                    size="small"
                    title={t("in_process")}
                    variant="tertiary"
                    style={styles.wfl}
                    onPress={() => handleTask(ConcrenRequestTypes.in_progress)}
                  />
                )}
              </View>
            </OrderItem>
          )}
        </View>
      </PageContainer>

      {/* {data?.state === ConcernStatus.WAITING_FOR_CONFIRM && ( */}
      {data?.state && showFinish[data?.state] && (
        <View
          style={[
            styles.bottomBtn,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <MainButton
            size="large"
            title={t("solved")}
            onPress={() => handleTask(ConcrenRequestTypes.solved)}
          />
        </View>
      )}
      {/* )} */}
    </>
  );
}

const styles = StyleSheet.create({
  bottomBtn: {
    padding: 16,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    ...blockShadow,
  },
  wfl: {
    // width: "100%",
    // borderWidth: 1,
    // borderBlockColor: baseColors.primary,
    // overflow: "hidden",
    // borderRadius: 50,
  },
  btnBlock: {
    width: "100%",
    gap: 8,
    paddingHorizontal: 4,
  },
});
