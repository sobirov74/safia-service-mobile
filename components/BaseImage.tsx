// components/SmartImage.tsx
import { baseURL } from "@/api/base_url";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  ImageProps,
  ImageSourcePropType,
  ImageStyle,
  Modal,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
} from "react-native";

export interface SmartImageProps extends Omit<ImageProps, "source" | "style"> {
  /** URI string or local require() source */
  source: string | ImageSourcePropType;
  /** Style for the image */
  style?: StyleProp<ImageStyle>;
  /** Color for the placeholder background */
  placeholderColor?: string;
  /** Optional custom placeholder component */
  PlaceholderComponent?: React.ReactNode;
  /** Enable preview modal on press */
  enablePreview?: boolean;
}

export const BaseImage: React.FC<SmartImageProps> = ({
  source,
  style,
  placeholderColor = "#e1e9ee",
  PlaceholderComponent,
  enablePreview = false,
  ...rest
}) => {
  const isRemote = typeof source === "string";
  const [loading, setLoading] = useState(isRemote);
  const [previewVisible, setPreviewVisible] = useState(false);
  const opacity = useRef(new Animated.Value(isRemote ? 0 : 1)).current;
  const imgSource =
    typeof source === "string"
      ? {
          uri: source?.startsWith("https://")
            ? source
            : `${baseURL}/base/${source}`,
        }
      : source;
  const { width, height } = Dimensions.get("window");

  const handleLoadStart = () => {
    if (isRemote) setLoading(true);
  };

  const handleLoadEnd = () => {
    if (isRemote) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setLoading(false));
    }
  };

  const openPreview = () => enablePreview && setPreviewVisible(true);
  const closePreview = () => setPreviewVisible(false);

  return (
    <>
      <Pressable
        style={[styles.container, style as object]}
        onPress={openPreview}
        disabled={!enablePreview}
      >
        {isRemote && (
          <View
            style={[styles.placeholder, { backgroundColor: placeholderColor }]}
          >
            {PlaceholderComponent || (
              <ActivityIndicator size="small" color="#888" />
            )}
          </View>
        )}

        <Animated.Image
          source={imgSource}
          style={[StyleSheet.absoluteFill, { opacity }, style]}
          onLoadStart={handleLoadStart}
          onLoadEnd={handleLoadEnd}
          {...rest}
        />
      </Pressable>

      {enablePreview && (
        <Modal
          visible={previewVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={closePreview}
        >
          <Pressable style={styles.modalOverlay} onPress={closePreview}>
            <Animated.Image
              source={imgSource}
              style={[
                { width: width * 0.9, height: height * 0.7 },
                styles.previewImage,
              ]}
              resizeMode="contain"
            />
          </Pressable>
        </Modal>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
  } as ImageStyle,
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  previewImage: {
    borderRadius: 8,
  },
});
