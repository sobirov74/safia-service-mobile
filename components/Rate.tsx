import { baseColors } from "@/constants/Colors";
import React, { useState } from "react";
import { Animated, TouchableOpacity, View } from "react-native";
import Svg, { Path } from "react-native-svg";

interface RateProps {
  max?: number;
  size?: number;
  onRate?: (value: number) => void;
}

export default function RateComponent({
  max = 5,
  size = 32,
  onRate,
}: RateProps) {
  const [rating, setRating] = useState(0);
  const scales = Array.from({ length: max }, () => new Animated.Value(1));

  const handlePress = (index: number) => {
    setRating(index + 1);
    onRate?.(index + 1);

    Animated.sequence([
      Animated.timing(scales[index], {
        toValue: 1.4,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scales[index], {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      {Array.from({ length: max }).map((_, i) => {
        const fill = i < rating ? baseColors.primary : "#CCCCCC";

        return (
          <TouchableOpacity
            key={i}
            onPress={() => handlePress(i)}
            activeOpacity={0.7}
          >
            <Animated.View style={{ transform: [{ scale: scales[i] }] }}>
              <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 2.5l3.09 6.26 6.91.99-5 4.87 1.18 6.88L12 17.77l-6.18 3.23L7 14.62 2 9.75l6.91-.99L12 2.5z"
                  fill={fill}
                />
              </Svg>
            </Animated.View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
