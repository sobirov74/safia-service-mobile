import { baseURL } from "@/api/base_url";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated from "react-native-reanimated";
const { width: VSW, height: VSH } = Dimensions.get("window");

export type VideoSource = string | number; // remote URI or require('...')

export interface VideoPreviewProps {
  videos: VideoSource[];
  visible: boolean;
  onRequestClose: () => void;
  initialIndex?: number;
  backgroundColor?: string;
  header?: (index: number, total: number) => React.ReactNode;
  muted?: boolean; // default muted state
}

export function ZoomableVideo({ source }: { source: VideoSource }) {
  const videoSource =
    typeof source === "string"
      ? {
          uri: source.startsWith("https://")
            ? source
            : `${baseURL}/base/${source}`,
        }
      : source;
  //videos={showPreviewVideo.map((item) => `${baseURL}/base/${item}`)}
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true;
    player.play();
  });

  return (
    <View style={vstyles.page}>
      <Animated.View style={[vstyles.videoWrap]}>
        <VideoView
          player={player}
          fullscreenOptions={{ enable: true }}
          allowsPictureInPicture
          style={vstyles.video}
          nativeControls
        />
      </Animated.View>
    </View>
  );
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({
  videos,
  visible,
  onRequestClose,
  initialIndex = 0,
  backgroundColor = "#000",
  header,
  muted: defaultMuted = true,
}) => {
  const listRef = useRef<FlatList<VideoSource>>(null);
  const [index, setIndex] = useState(initialIndex);
  const [playingIndex, setPlayingIndex] = useState<number>(initialIndex);

  useEffect(() => {
    if (visible) {
      setIndex(initialIndex);
      setPlayingIndex(initialIndex);
    }
  }, [visible, initialIndex]);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems?.length > 0 && viewableItems[0].index != null) {
      const i = viewableItems[0].index as number;
      setIndex(i);
      setPlayingIndex(i);
    }
  }).current;
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 80 });

  const Header = header ? (
    header(index + 1, videos.length)
  ) : (
    <View style={vstyles.headerBar}>
      <Text style={vstyles.counterText}>
        {index + 1} / {videos.length}
      </Text>
      <Pressable onPress={onRequestClose} style={vstyles.closeBtn}>
        <Text style={vstyles.closeBtnText}>×</Text>
      </Pressable>
    </View>
  );

  return (
    <Modal
      visible={visible}
      onRequestClose={onRequestClose}
      hardwareAccelerated
      transparent={false}
      animationType="fade"
      statusBarTranslucent
    >
      <SafeAreaView style={[vstyles.container, { backgroundColor }]}>
        {Header}
        <FlatList
          ref={listRef}
          data={videos}
          keyExtractor={(_, i) => `${i}`}
          renderItem={({ item, index: i }) => (
            <View style={vstyles.page}>
              <ZoomableVideo source={item} />
            </View>
          )}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewConfigRef.current}
        />
      </SafeAreaView>
    </Modal>
  );
};

const vstyles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: {
    position: "absolute",
    top: Platform.select({ ios: 16, android: 8 }),
    left: 0,
    right: 0,
    height: 48,
    zIndex: 1000,
    alignItems: "center",
    justifyContent: "center",
  },
  counterText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    opacity: 0.9,
  },
  closeBtn: {
    position: "absolute",
    right: 12,
    top: 4,
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  closeBtnText: {
    color: "#fff",
    fontSize: 22,
    marginTop: 2,
    zIndex: -1,
  },
  page: {
    width: VSW,
    height: VSH,
    alignItems: "center",
    justifyContent: "center",
  },
  videoWrap: {
    width: VSW,
    height: VSH,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  video: { width: VSW, height: VSH },
  bufferOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  controls: { position: "absolute", bottom: 40, left: 12, right: 12 },
  controlsRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  progress: { flex: 1, height: 24, justifyContent: "center" },
  progressBg: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
  },
  progressFill: {
    position: "absolute",
    left: 0,
    height: 3,
    backgroundColor: "#fff",
    borderRadius: 2,
  },
  time: { color: "#fff", minWidth: 42, textAlign: "center" },
});
