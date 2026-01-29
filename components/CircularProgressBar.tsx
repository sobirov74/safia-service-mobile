import { baseColors } from "@/constants/Colors";
import React, { useEffect, useMemo, useRef } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import Typography, { Weight } from "./Typography";

type Props = {
  /** 0..1 */
  progress: number;
  size?: number;
  strokeWidth?: number;
  trackColor?: string;
  progressColor?: string;
  durationMs?: number;
  showPercent?: boolean;
};

export const CircularProgress: React.FC<Props> = ({
  progress,
  size = 128,
  strokeWidth = 12,
  trackColor = "#F0EEE9",
  progressColor = baseColors.primary,
  durationMs = 900,
  showPercent = true,
}) => {
  // clamp 0..1
  const target = Math.max(0, Math.min(1, progress));
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const radius = useMemo(() => (size - strokeWidth) / 2, [size, strokeWidth]);
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius]);

  // animation value goes 0..1 and drives strokeDashoffset
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: target,
      duration: durationMs,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true, // used only for transforms; we still map value in JS below
    }).start();
  }, [target, durationMs]);

  // We can’t pass an Animated node directly to strokeDashoffset,
  // so we interpolate to a number in render.
  const dashOffset = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  return (
    <View
      style={{
        width: size,
        height: size,
        padding: 12,
        backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
      }}
    >
      {/* rotate -90deg so progress starts at 12 o'clock */}
      <View style={{ transform: [{ rotate: "-90deg" }] }}>
        <Svg width={size} height={size}>
          {/* Track */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={trackColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
          />
          {/* Progress */}
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={progressColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={dashOffset}
            fill="none"
          />
        </Svg>
      </View>

      {/* Inner "hole" to mimic donut style */}
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFillObject,
          {
            alignItems: "center",
            justifyContent: "center",
          },
        ]}
      >
        <View
          style={{
            width: size - strokeWidth * 2.2,
            height: size - strokeWidth * 2.2,
            borderRadius: (size - strokeWidth * 2.2) / 2,
            backgroundColor: "white",
          }}
        />
      </View>

      {/* Center label */}
      {showPercent && (
        <View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFillObject,
            { alignItems: "center", justifyContent: "center" },
          ]}
        >
          <Typography
            weight={Weight.bold}
            style={{
              fontSize: 24,
              color: baseColors.black,
            }}
          >
            {(target * 100)?.toFixed(1)}%
          </Typography>
        </View>
      )}
    </View>
  );
};

// Helper to allow Animated props on Circle
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
