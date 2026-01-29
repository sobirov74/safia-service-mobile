// ImagePreview.tsx
// A full-screen, zoomable (pinch & double‑tap), swipeable image preview for React Native (TypeScript)
// Dependencies: react-native-gesture-handler (>= 2.16), react-native-reanimated (>= 3)
// Usage example at bottom of file.

import { baseURL } from "@/api/base_url";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { BaseImage } from "./BaseImage";
import SafeArea from "./SafeArea";
import Typography from "./Typography";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Types
export type ImageSource = string | number; // remote URI string or require('...')

export interface ImagePreviewProps {
  images: ImageSource[];
  visible: boolean;
  onRequestClose: () => void;
  initialIndex?: number;
  backgroundColor?: string;
  header?: (index: number, total: number) => React.ReactNode;
}

// A zoomable/pannable image using Gesture Handler + Reanimated
function ZoomableImage({ source }: { source: ImageSource }) {
  const scale = useSharedValue(1);
  const translationX = useSharedValue(0);
  const translationY = useSharedValue(0);

  const [naturalSize, setNaturalSize] = useState<{
    w: number;
    h: number;
  } | null>(null);

  // Load intrinsic image size for nicer double-tap logic (optional)
  useEffect(() => {
    if (typeof source === "string") {
      Image.getSize(
        source,
        (w, h) => setNaturalSize({ w, h }),
        () => setNaturalSize(null)
      );
    } else {
      const resolved = Image.resolveAssetSource(source);
      if (resolved?.width && resolved?.height)
        setNaturalSize({ w: resolved.width, h: resolved.height });
    }
  }, [source]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translationX.value },
      { translateY: translationY.value },
      { scale: scale.value },
    ],
  }));

  const imageAspect = (() => {
    if (!naturalSize) return SCREEN_HEIGHT / SCREEN_WIDTH; // arbitrary
    return naturalSize.h / naturalSize.w;
  })();

  const targetWidth = SCREEN_WIDTH;
  const targetHeight = Math.min(SCREEN_HEIGHT, targetWidth * imageAspect);

  return (
    <SafeArea>
      <View style={styles.imageContainer}>
        <Animated.View style={[styles.animatedWrap, animatedStyle]}>
          <BaseImage
            source={
              typeof source === "string"
                ? {
                    uri: source?.startsWith("https://")
                      ? source
                      : `${baseURL}/base/${source}`,
                  }
                : source
            }
            style={{
              width: targetWidth,
              height: targetHeight,
              resizeMode: "contain",
            }}
          />
        </Animated.View>
      </View>
    </SafeArea>
  );
}

const ImagePreview: React.FC<ImagePreviewProps> = ({
  images,
  visible,
  onRequestClose,
  initialIndex = 0,
  backgroundColor = "#000",
  header,
}) => {
  const listRef = useRef<FlatList<ImageSource>>(null);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (visible) setIndex(initialIndex);
  }, [visible, initialIndex]);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems?.length > 0 && viewableItems[0].index != null) {
      setIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 80 });

  // Disable swiping when zoomed (so pan gestures don't fight with FlatList)

  const Header = header ? (
    header(index + 1, images.length)
  ) : (
    <View style={styles.headerBar}>
      <Typography style={styles.counterText}>
        {index + 1} / {images.length}
      </Typography>
      <Pressable onPress={onRequestClose} hitSlop={10} style={styles.closeBtn}>
        <Typography style={styles.closeBtnText}>×</Typography>
      </Pressable>
    </View>
  );

  return (
    <SafeArea style={[{ backgroundColor }]}>
      <Modal
        visible={visible}
        onRequestClose={onRequestClose}
        hardwareAccelerated
        animationType="fade"
        statusBarTranslucent
      >
        <StatusBar />
        {Header}
        <FlatList
          ref={listRef}
          data={images}
          keyExtractor={(_, i) => `${i}`}
          renderItem={({ item }) => (
            <View style={styles.page}>
              <ZoomableImage source={item} />
            </View>
          )}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewConfigRef.current}
        />
      </Modal>
    </SafeArea>
  );
};

// Styles
const styles = StyleSheet.create({
  headerBar: {
    position: "absolute",
    top: Platform.select({ ios: 40, android: 30 }),
    left: 0,
    right: 0,
    height: 48,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  counterText: {
    // color: "#fff",
    // fontSize: 16,
    // fontWeight: "600",
    color: baseColors.black,
    textAlign: "center",
    opacity: 0.9,
  },
  closeBtn: {
    position: "absolute",
    right: 12,
    top: 1,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  closeBtnText: {
    color: baseColors.black,
    fontSize: 28,
    lineHeight: 28,
    marginTop: -3,
  },
  page: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  animatedWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default ImagePreview;
