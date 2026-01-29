// components/PhotoUpload.tsx
import { baseURL } from "@/api/base_url";
import { filesMutation } from "@/api/files";
import ArrowIcon from "@/assets/icons/arrow.svg";
import EyeIcon from "@/assets/icons/eye.svg";
import ImportPhotoIcon from "@/assets/icons/galery-import.svg";
import TrashIcon from "@/assets/icons/trash.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import * as ImagePicker from "expo-image-picker";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BaseImage } from "./BaseImage";
import { MainButton } from "./Button";
import Typography, { Weight } from "./Typography";

type PhotoUploadProps = {
  /** max number of photos allowed */
  maxPhotos?: number;
  /** called whenever the photo list changes */
  onChange?: (uris: string[]) => void;
  label?: string;
};

export type ImagePickerRefType = {
  pickImage: () => void;
};

export const MainImagePicker = forwardRef<ImagePickerRefType, PhotoUploadProps>(
  ({ maxPhotos = 4, onChange, label = "Прикрепите фотографии" }, ref) => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";
    const [photos, setPhotos] = useState<string[]>([]);
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();
    const { mutate, isPending } = filesMutation();

    // pick one or more images
    const pickImage = async () => {
      if (Platform.OS === "android") {
        try {
          const { status } =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (status !== "granted") {
            Alert.alert("Доступ отклонён", "Нужно разрешение на доступ к фото");
            return;
          }
        } catch (error) {
          toast(JSON.stringify(error));
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        quality: 0.6,
      });

      if (!result.canceled) {
        const uris = result.assets.map((a) => a.uri);
        mutate(uris, {
          onSuccess: ({ file_paths }) => {
            const paths = file_paths.map((item) => `${item}`);
            setPhotos((prev) => [...prev, ...paths]);
          },
        });
      }
    };

    useImperativeHandle(ref, () => ({
      pickImage() {
        pickImage();
      },
    }));

    // remove one photo
    const removePhoto = (uri: string) => {
      setPhotos((prev) => prev.filter((p) => p !== uri));
      // if the removed photo was in preview, close or adjust
      if (previewIndex !== null) {
        const newList = photos.filter((p) => p !== uri);
        if (newList.length === 0) {
          setPreviewIndex(null);
        } else {
          setPreviewIndex((i) => Math.min(i!, newList.length - 1));
        }
      }
    };

    // open preview
    const openPreview = (index: number) => setPreviewIndex(index);
    const closePreview = () => setPreviewIndex(null);

    // navigate preview
    const prev = () => setPreviewIndex((i) => (i! > 0 ? i! - 1 : i));
    const next = () =>
      setPreviewIndex((i) => (i! < photos.length - 1 ? i! + 1 : i));

    // clear all
    const clearAll = () => setPhotos([]);

    // render each thumbnail
    const renderItem = ({ item, index }: { item: string; index: number }) => (
      <View style={styles.thumbWrap}>
        <BaseImage source={`${item}`} style={styles.thumbnail} />
        <TouchableOpacity
          style={styles.previewIcon}
          onPress={() => openPreview(index)}
        >
          <EyeIcon color={baseColors.white} />
        </TouchableOpacity>
      </View>
    );

    // notify parent
    useEffect(() => {
      onChange?.(photos);
    }, [photos]);

    return (
      <View style={styles.container}>
        <Typography weight={Weight.bold} style={styles.title}>
          {label}
        </Typography>
        <View
          style={[
            styles.box,
            {
              backgroundColor: !isDark
                ? baseColors.baseBg
                : baseColors.black600,
            },
          ]}
        >
          {photos.length === 0 ? (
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
              onPress={pickImage}
              activeOpacity={0.7}
            >
              <ImportPhotoIcon />
              {isPending ? (
                <ActivityIndicator size="small" color={"#007AFF"} />
              ) : (
                <Typography style={styles.addText}>{t("add")}</Typography>
              )}
            </TouchableOpacity>
          ) : (
            <>
              <FlatList
                data={photos}
                renderItem={renderItem}
                keyExtractor={(uri) => uri}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.list}
              />

              <View style={styles.actions}>
                <TouchableOpacity
                  onPress={pickImage}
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
            {/* Close */}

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
              <Typography weight={Weight.bold} style={styles.titleP}>
                {t("image_preview_text")}
              </Typography>
              <MainButton
                style={[styles.modalClose, blockShadow]}
                onPress={closePreview}
                title={<ArrowIcon color={baseColors.primary} />}
              />
            </View>
            {/* Image */}
            {previewIndex !== null && (
              <Image
                source={{
                  uri: photos[previewIndex]?.startsWith("https://")
                    ? photos[previewIndex]
                    : `${baseURL}/base/${photos[previewIndex]}`,
                }}
                style={styles.modalImage}
                resizeMode="contain"
              />
            )}

            {/* Prev/Next */}
            {previewIndex !== null && (
              <>
                <TouchableOpacity
                  style={[
                    styles.modalArrow,
                    {
                      left: 16,
                      transform: [{ rotate: "180deg" }],
                    },
                  ]}
                  onPress={prev}
                  disabled={previewIndex === 0}
                >
                  <ArrowIcon color={baseColors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalArrow, { right: 16 }]}
                  onPress={next}
                  disabled={previewIndex === photos.length - 1}
                >
                  <ArrowIcon color={baseColors.white} />
                </TouchableOpacity>
              </>
            )}

            {/* Bottom remove button */}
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
                  onPress={() => removePhoto(photos[previewIndex])}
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
                    {t("remove")}
                  </Typography>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Modal>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: { marginVertical: 12 },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 8 },

  box: {
    borderRadius: 12,
    padding: 12,
    minHeight: 120,
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    width: 150,
    justifyContent: "center",
    margin: "auto",
  },
  addText: { marginLeft: 8, fontSize: 16 },
  titleP: {
    textAlign: "center",
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: -1,
  },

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
  thumbnail: {
    width: 60,
    height: 60,
    // borderRadius: 30,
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
  removeIcon: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 4,
    borderRadius: 12,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 12,
  },

  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalImage: {
    width: "100%",
    height: "70%",
  },
  modalClose: {
    transform: [{ rotate: "180deg" }],
    width: 60,
    paddingVertical: 12,
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "flex-end",
    backgroundColor: "transparent",
    paddingRight: 10,
    marginTop: -10,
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
    flexDirection: "row",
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
