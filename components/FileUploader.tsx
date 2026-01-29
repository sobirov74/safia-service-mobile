// components/FileUpload.tsx
import { baseURL } from "@/api/base_url";
import { filesMutation } from "@/api/files";
import ArrowIcon from "@/assets/icons/arrow.svg";
import EyeIcon from "@/assets/icons/eye.svg";
import ImportPhotoIcon from "@/assets/icons/galery-import.svg";
import MyOrdersIcon from "@/assets/icons/my-orders.svg";
import InfoIcon from "@/assets/icons/reglament.svg";
import TrashIcon from "@/assets/icons/trash.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import toast from "@/utils/toast";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import * as Linking from "expo-linking";

import { extOf, isImagePath } from "@/utils/files";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BaseImage } from "./BaseImage";
import BottomSheetHeader from "./BottomSheetHeader";
import MyBottomSheet from "./MyBottomSheet";
import Typography, { Weight } from "./Typography";

type PhotoUploadProps = {
  /** max number of files allowed */
  maxPhotos?: number;
  /** called whenever the list of SAVED URLs changes */
  onChange?: (uris: string[]) => void;
  label?: string;
  setOnUpload?: boolean;
};

type SavedItem = string; // server-returned path (e.g. "files/abc.jpg")

enum DocType {
  galery = "galery",
  file = "file",
}

export type FilePickerRef = {
  pickFile: () => void;
};

const DocumentPath = [
  { value: "galery", label: "galery" },
  { value: "file", label: "file" },
];
export const MainFilePicker = forwardRef<FilePickerRef, PhotoUploadProps>(
  (
    { maxPhotos = 10, onChange, label = "Прикрепите файлы", setOnUpload },
    ref
  ) => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";
    const sheetRef = useRef<BottomSheetModal>(null);
    const [items, setItems] = useState<SavedItem[]>([]);
    const [previewIndex, setPreviewIndex] = useState<number | null>(null); // only used for image preview
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();
    const { mutate, isPending } = filesMutation();

    const remainingSlots = useMemo(
      () => Math.max(0, maxPhotos - items.length),
      [maxPhotos, items.length]
    );

    // pick one or more files (any type)
    const pickFiles = async (docTypeLocal: DocType) => {
      try {
        // Expo DocumentPicker uses system UI; no extra runtime permissions usually needed.
        const result: any = await (docTypeLocal === DocType.galery
          ? ImagePicker.launchImageLibraryAsync({
              allowsMultipleSelection: true,
              mediaTypes: "images",
              selectionLimit: maxPhotos,
              quality: 0.6,
            })
          : DocumentPicker.getDocumentAsync({
              multiple: true,
              copyToCacheDirectory: true,
              type: "*/*",
            }));

        // normalize various return shapes across SDKs
        if (!result || result.type === "cancel") return;

        const assets: any[] = Array.isArray(result)
          ? result
          : Array.isArray(result.assets)
          ? result.assets
          : Array.isArray(result.selected)
          ? result.selected
          : result.type === "success" && result.uri
          ? [result]
          : [];
        const uris = assets.map((a) => a.uri);

        let picked: Array<{ uri: string; name?: string }> = [];
        if (Array.isArray(result)) picked = result;
        else if (Array.isArray(result.assets)) picked = result.assets;
        else if (Array.isArray(result.selected)) picked = result.selected;
        else if (result.type === "success" && result.uri) picked = [result];

        if (picked.length === 0) return;

        // enforce remainingSlots
        const slice = remainingSlots > 0 ? picked.slice(0, remainingSlots) : [];
        if (picked.length > slice.length) {
          toast(t("limit_exceeded") || "Превышен лимит файлов");
        }
        if (slice?.length === 0) return;

        mutate(uris, {
          onSuccess: ({ file_paths }) => {
            handleCloseModal();
            if (setOnUpload) setItems(file_paths);
            else setItems((prev) => [...prev, ...file_paths]);
          },
          onError: (e: any) => {
            toast("Ошибка, Не удалось загрузить файлы");
          },
        });
      } catch (error) {}
    };

    useImperativeHandle(ref, () => ({
      pickFile() {
        Platform.OS === "ios"
          ? handlePresentModalPress()
          : pickFiles(DocType.file);
      },
    }));

    // remove one
    const removeItem = (path: string) => {
      setItems((prev) => prev.filter((p) => p !== path));
      if (previewIndex !== null) {
        const newList = items.filter((p) => p !== path);
        if (newList.length === 0) {
          setPreviewIndex(null);
        } else {
          setPreviewIndex((i) => Math.min(i!, newList.length - 1));
        }
      }
    };

    const handleCloseModal = useCallback(() => {
      sheetRef.current?.close();
    }, []);

    const handlePresentModalPress = useCallback(() => {
      sheetRef.current?.present();
    }, []);

    // clear all
    const clearAll = () => setItems([]);

    // open preview:
    // - images → open internal modal
    // - other files → open with OS
    const openPreview = (index: number) => {
      const path = items[index];
      if (isImagePath(path)) setPreviewIndex(index);
      else Linking.openURL(`${baseURL}/base/${path}`);
    };

    const closePreview = () => setPreviewIndex(null);
    const prev = () => setPreviewIndex((i) => (i! > 0 ? i! - 1 : i));
    const next = () =>
      setPreviewIndex((i) => (i! < items.length - 1 ? i! + 1 : i));

    const renderItem = ({ item, index }: { item: string; index: number }) => {
      const isImg = isImagePath(item);
      return (
        <View style={styles.thumbWrap}>
          {isImg ? (
            <BaseImage source={`${item}`} style={styles.thumbnail} />
          ) : (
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

    // parent notify
    useEffect(() => {
      onChange?.(items);
    }, [items]);

    return (
      <>
        <MyBottomSheet sheetRef={sheetRef} snapPoints={["60%", "60%"]}>
          <BottomSheetHeader
            label={t("upload_from")}
            onClose={handleCloseModal}
          />
          <View
            style={{
              padding: 16,
              borderRadius: 20,
              marginTop: 12,
              height: 180,
              backgroundColor: isDark ? baseColors.black800 : baseColors.white,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginTop: 40,
                flexBasis: 1,
                height: "100%",
                flex: 1,
              }}
            >
              {DocumentPath?.map((item, idx) => (
                <Pressable
                  key={item.value}
                  onPress={() => pickFiles(item.value as DocType)}
                  style={{
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.baseBg,
                    paddingVertical: 12,
                    paddingHorizontal: 20,
                    borderRadius: 20,
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <View
                    style={{
                      backgroundColor: isDark
                        ? baseColors.black800
                        : baseColors.white,
                      height: 50,
                      width: 50,
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 16,
                      ...blockShadow,
                    }}
                  >
                    {idx % 2 ? <MyOrdersIcon /> : <InfoIcon />}
                  </View>

                  <Typography
                    style={{ marginTop: 15, textAlign: "center", fontSize: 14 }}
                  >
                    {t(`${item.value}`)}
                  </Typography>
                </Pressable>
              ))}
            </View>
          </View>
        </MyBottomSheet>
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
            {items.length === 0 ? (
              <TouchableOpacity
                disabled={isPending}
                style={[
                  styles.addButton,
                  {
                    ...blockShadow,
                    backgroundColor: isDark
                      ? baseColors.black600
                      : baseColors.white,
                  },
                ]}
                onPress={() =>
                  Platform.OS === "ios"
                    ? handlePresentModalPress()
                    : pickFiles(DocType.file)
                }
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
                  data={items}
                  renderItem={renderItem}
                  keyExtractor={(uri) => uri}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.list}
                />

                <View style={styles.actions}>
                  <TouchableOpacity
                    disabled={isPending}
                    onPress={() =>
                      Platform.OS === "ios"
                        ? handlePresentModalPress()
                        : pickFiles(DocType.file)
                    }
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

          {/* Full-screen image preview modal */}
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
                  {" "}
                  {t("image_preview_text")}{" "}
                </Typography>

                <View
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <TouchableOpacity
                    style={[styles.modalClose, blockShadow]}
                    onPress={closePreview}
                  >
                    <ArrowIcon color={baseColors.primary} />
                  </TouchableOpacity>
                </View>
              </View>

              {previewIndex !== null && (
                <Image
                  source={{
                    uri: items[previewIndex]?.startsWith("https://")
                      ? items[previewIndex]
                      : `${baseURL}/base/${items[previewIndex]}`,
                  }}
                  style={styles.modalImage}
                  resizeMode="contain"
                />
              )}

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
                    disabled={previewIndex === items.length - 1}
                  >
                    <ArrowIcon color={baseColors.white} />
                  </TouchableOpacity>
                </>
              )}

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
                    onPress={() => removeItem(items[previewIndex!])}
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
      </>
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
  },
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

  // Modal
  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  modalImage: { width: "100%", height: "70%" },
  modalClose: {
    position: "absolute",
    top: "-50%",
    zIndex: 10,
    transform: [{ translateY: -10 }, { rotate: "180deg" }],
    left: 20,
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
