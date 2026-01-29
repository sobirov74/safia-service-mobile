import ArrowIcon from "@/assets/icons/arrow.svg";
import EyeIcon from "@/assets/icons/eye.svg";
import ImportPhotoIcon from "@/assets/icons/galery-import.svg"; // reused as "Capture" icon
import TrashIcon from "@/assets/icons/trash.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
// import { Video } from "expo-av";
import { filesMutation } from "@/api/files";
import { extOf } from "@/utils/files";
import * as ImagePicker from "expo-image-picker";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BaseImage } from "./BaseImage";
import SafeArea from "./SafeArea";
import Typography, { Weight } from "./Typography";
import { ZoomableVideo } from "./VideoPreviewer";

export type CaptureMode = "photo" | "video";

type AssetsType = {
  uploaded?: string[];
  cacheFiles?: string[]; // if it is uploadOnChange=false you will use this value, file path from directory
};

const initialValue: AssetsType = {
  uploaded: [],
  cacheFiles: [],
};

type PhotoUploadProps = {
  /** max number of assets allowed */
  maxFiles?: number;
  /** called whenever uploaded file list changes (server paths) */
  onChange?: (val: AssetsType) => void;
  /** label above the block */
  label?: string;
  /** choose capture mode; defaults to photos */
  mode?: CaptureMode;
  uploadOnChange?: boolean;

  defaultValues?: string[];
};

export const MainFilePicker: React.FC<PhotoUploadProps> = ({
  maxFiles = 8,
  onChange,
  label = "Прикрепите фотографии",
  mode = "photo",
  uploadOnChange,
  defaultValues,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [assets, setAssets] = useState<AssetsType>(initialValue);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { mutate, isPending } = filesMutation();
  const filesLength = useMemo(
    () => (assets?.cacheFiles?.length || 0) + (assets?.uploaded?.length || 0),
    [assets?.cacheFiles?.length, assets.uploaded?.length]
  );

  const canAddMore = useMemo(
    () => filesLength < maxFiles,
    [filesLength, maxFiles]
  );

  const requestCameraPerms = useCallback(async () => {
    try {
      const cam = await ImagePicker.requestCameraPermissionsAsync();
      if (cam.status !== "granted") {
        Alert.alert("Доступ к камере отклонён", "Нужно разрешение на камеру");
        return false;
      }
      return true;
    } catch (e) {
      toast(String(e));
      return false;
    }
  }, []);

  // capture image or video strictly from camera
  const capture = useCallback(async () => {
    if (!canAddMore) {
      toast(t("maximum_reached") || "Достигнут лимит вложений");
      return;
    }

    const ok = await requestCameraPerms();
    if (!ok) return;

    try {
      const pickerOpts: ImagePicker.ImagePickerOptions = {
        mediaTypes: mode === "photo" ? "images" : "videos",
        quality: 0.5,
        // iOS/Android video tuning (harmless for images)
        videoMaxDuration: 60,
        videoQuality: ImagePicker.UIImagePickerControllerQualityType.Medium,
        allowsEditing: false,
      };

      const result = await ImagePicker.launchCameraAsync(pickerOpts);

      if (!result.canceled && result.assets?.length) {
        // enforce maxPhotos by slicing
        const uris = result.assets
          .map((a) => a.uri)
          .slice(0, maxFiles - filesLength);
        if (uploadOnChange) {
          mutate(uris, {
            onSuccess: ({ file_paths }) => {
              const paths = file_paths.map((item: string) => `${item}`);
              handleAssets({
                uploaded: [...(assets.uploaded || []), ...paths].slice(
                  0,
                  maxFiles
                ),
              });
            },
            onError: (err: any) => toast(String(err?.message || err)),
          });
        } else
          handleAssets({
            cacheFiles: [...(assets.cacheFiles || []), ...uris].slice(
              0,
              maxFiles
            ),
          });
      }
    } catch (error: any) {
      toast(String(error?.message || error));
    }
  }, [
    filesLength,
    canAddMore,
    maxFiles,
    mode,
    // mutate,
    requestCameraPerms,
    t,
  ]);

  const handleAssets = useCallback(
    (items: AssetsType) => {
      setAssets({ ...assets, ...items });
      onChange?.({ ...assets, ...items });
    },
    [onChange, assets]
  );

  // remove one
  const removeItem = useCallback(
    (uri: string) => {
      handleAssets({ uploaded: assets.uploaded?.filter((p) => p !== uri) });
      if (previewIndex !== null) {
        const newList = assets.uploaded?.filter((p) => p !== uri);
        if (newList?.length === 0) setPreviewIndex(null);
        else setPreviewIndex((i) => Math.min(i!, (newList?.length || 0) - 1));
      }
    },
    [handleAssets, assets]
  );

  const openPreview = (index: number) => setPreviewIndex(index);
  const closePreview = () => setPreviewIndex(null);
  const prev = () => setPreviewIndex((i) => (i! > 0 ? i! - 1 : i));
  const next = () =>
    setPreviewIndex((i) => (i! < filesLength - 1 ? i! + 1 : i));
  const clearAll = () => handleAssets(initialValue);

  const renderItem = ({ item, index }: { item: string; index: number }) => {
    const isVideo = /(\.mp4|\.mov|\.m4v|\.webm)$/i.test(item);
    return (
      <View style={styles.thumbWrap}>
        {isVideo ? (
          <View
            style={[
              styles.thumbnail,
              styles.fileTile,
              {
                backgroundColor: isDark
                  ? baseColors.black800
                  : baseColors.white,
              },
            ]}
          >
            <Typography weight={Weight.bold}>{extOf(item)}</Typography>
          </View>
        ) : (
          <BaseImage
            source={item}
            style={styles.thumbnail}
            // isFromMemory={!uploadOnChange}
          />
        )}
        <TouchableOpacity
          style={styles.previewIcon}
          onPress={() => openPreview(index)}
        >
          <EyeIcon color={baseColors.white} />
        </TouchableOpacity>
      </View>
    );
  };
  const renderLocalItem = ({ item }: { item: string }) => {
    // const isVideo = /(\.mp4|\.mov|\.m4v|\.webm)$/i.test(item);
    return (
      <View style={styles.thumbWrap}>
        {/* {isVideo ? ( */}
        <View
          style={[
            styles.thumbnail,
            styles.fileTile,
            {
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            },
          ]}
        >
          <Typography weight={Weight.bold}>{extOf(item)}</Typography>
        </View>
        {/* ) : (
          <View
            style={[
              styles.thumbnail,
              styles.fileTile,
              {
                backgroundColor: isDark
                  ? baseColors.black800
                  : baseColors.white,
              },
            ]}
          >
            <Typography weight={Weight.bold}>{extOf(item)}</Typography>
          </View>
        )} */}
      </View>
    );
  };

  useEffect(() => {
    if (defaultValues) setAssets({ uploaded: defaultValues });
  }, [defaultValues]);

  return (
    <View style={styles.container}>
      <Typography weight={Weight.bold} style={styles.title}>
        {label}
      </Typography>
      {/* <Loading visible={isPending} /> */}

      <View
        style={[
          styles.box,
          {
            backgroundColor: !isDark ? baseColors.baseBg : baseColors.black600,
          },
        ]}
      >
        {filesLength === 0 ? (
          <TouchableOpacity
            style={[
              styles.addButton,
              {
                ...blockShadow,
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.white,
              },
            ]}
            onPress={capture}
            activeOpacity={0.7}
          >
            <ImportPhotoIcon />
            {isPending ? (
              <ActivityIndicator size="small" color={"#007AFF"} />
            ) : (
              <Typography style={styles.addText}>
                {mode === "photo" ? t("make_photo") : t("record_video")}
              </Typography>
            )}
          </TouchableOpacity>
        ) : (
          <>
            <View style={{ flexDirection: "row" }}>
              <FlatList
                data={assets?.uploaded || []}
                renderItem={renderItem}
                keyExtractor={(_, idx) => `${idx}`}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.list}
              />
              <FlatList
                data={assets?.cacheFiles || []}
                renderItem={renderLocalItem}
                keyExtractor={(_, idx) => `${idx}`}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.list}
              />
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={capture}
                style={{
                  ...blockShadow,
                  borderRadius: 16,
                  padding: 8,
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                }}
              >
                {isPending ? (
                  <ActivityIndicator size="small" color={"#007AFF"} />
                ) : (
                  <ImportPhotoIcon />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={clearAll}
                style={{
                  ...blockShadow,
                  borderRadius: 16,
                  padding: 8,
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                }}
              >
                <TrashIcon color={Colors[colorScheme || "dark"].danger} />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* Full-screen preview modal */}
      <Modal visible={previewIndex !== null} transparent>
        <SafeArea>
          <View
            style={[
              styles.modalContainer,
              {
                backgroundColor: isDark
                  ? baseColors.black600
                  : baseColors.baseBg,
              },
            ]}
          >
            {/* Top bar */}
            <View
              style={[
                styles.modalTopBar,
                blockShadow,
                {
                  backgroundColor: isDark
                    ? baseColors.black800
                    : baseColors.white,
                  paddingTop: insets.top,
                },
              ]}
            >
              <Typography weight={Weight.bold}>
                {t("image_preview_text") ||
                  (mode === "photo" ? "Просмотр фото" : "Просмотр видео")}
              </Typography>
              <View
                style={{ position: "relative", width: "100%", height: "100%" }}
              >
                <TouchableOpacity
                  style={[styles.modalClose, blockShadow]}
                  onPress={closePreview}
                >
                  <ArrowIcon color={baseColors.primary} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Media */}
            {previewIndex !== null &&
              (/(\.mp4|\.mov|\.m4v|\.webm)$/i.test(
                assets?.uploaded![previewIndex]
              ) ? (
                <ZoomableVideo source={`${assets.uploaded?.[previewIndex]}`} />
              ) : (
                <BaseImage
                  source={assets.uploaded?.[previewIndex] || ""}
                  style={styles.modalImage}
                  resizeMode="contain"
                />
              ))}

            {/* Prev/Next */}
            {previewIndex !== null && (
              <>
                <TouchableOpacity
                  style={[
                    styles.modalArrow,
                    { left: 16, transform: [{ rotate: "180deg" }] },
                  ]}
                  onPress={prev}
                  disabled={previewIndex === 0}
                >
                  <ArrowIcon color={baseColors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalArrow, { right: 16 }]}
                  onPress={next}
                  disabled={previewIndex === filesLength - 1}
                >
                  <ArrowIcon color={baseColors.white} />
                </TouchableOpacity>
              </>
            )}

            {/* Bottom remove */}
            {previewIndex !== null && (
              <View
                style={[
                  styles.modalBottomBar,
                  blockShadow,
                  {
                    backgroundColor: isDark
                      ? baseColors.black
                      : baseColors.white,
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={() => removeItem(assets.uploaded![previewIndex!])}
                  style={[
                    styles.modalRemoveButton,
                    {
                      backgroundColor: isDark
                        ? baseColors.black600
                        : baseColors.baseBg,
                    },
                  ]}
                >
                  <TrashIcon color={Colors[colorScheme || "dark"].danger} />
                  <Typography style={{ marginLeft: 8 }}>
                    {t("remove") || "Удалить"}
                  </Typography>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </SafeArea>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: 12 },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
  box: { borderRadius: 12, padding: 12, minHeight: 120 },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    width: 190,
    justifyContent: "center",
    margin: "auto",
  },
  addText: { marginLeft: 8, fontSize: 16 },
  list: { flexGrow: 0 },
  thumbWrap: {
    marginRight: 10,
    position: "relative",
    width: 60,
    height: 60,
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  thumbnail: { width: 60, height: 60 },
  fileTile: {
    alignItems: "center",
    justifyContent: "center",
  },
  previewIcon: {
    position: "absolute",
    inset: 0,
    backgroundColor: "#00000066",
    padding: 4,
    width: "100%",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 12,
  },
  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  modalImage: { width: "100%", height: "70%" },
  modalClose: {
    position: "absolute",
    top: "-50%",
    zIndex: 10,
    transform: [{ translateY: "-50%" }, { rotate: "180deg" }],
    left: 0,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  modalArrow: {
    position: "absolute",
    top: "50%",
    zIndex: 10,
    backgroundColor: baseColors.lightTextGray,
    padding: 16,
    borderRadius: 16,
  },
  modalBottomBar: {
    position: "absolute",
    bottom: 40,
    paddingHorizontal: 12,
    paddingVertical: 16,
    left: 0,
    right: 0,
    width: "100%",
    alignItems: "center",
  },
  modalTopBar: {
    position: "absolute",
    top: 0,
    paddingBottom: 12,
    paddingVertical: 16,
    left: 0,
    right: 0,
    width: "100%",
    alignItems: "center",
  },
  modalRemoveButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
    width: "100%",
    justifyContent: "center",
  },
});

export default MainFilePicker;
