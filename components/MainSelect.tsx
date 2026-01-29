import ArrowIcon from "@/assets/icons/arrow.svg";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import Typography, { Weight } from "./Typography";

interface Option {
  label: string;
  value: string;
}

interface MainSelectProps {
  options?: Option[] | undefined;
  selectedValue?: string;
  placeholder?: string;
  onSelect: (value: string) => void;
  label?: string;
}

const MainSelect: React.FC<MainSelectProps> = ({
  options = [],
  selectedValue,
  placeholder = "Select...",
  onSelect,
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isOpen ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [isOpen, animation]);

  const rotateZ = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "90deg"],
  });
  const contentOpacity = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });
  const contentScale = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1],
  });

  const selectedLabel = options.find((o) => o.value === selectedValue)?.label;

  return (
    <View style={styles.container}>
      {label && (
        <Typography weight={Weight.bold} style={styles.label}>
          {label}
        </Typography>
      )}
      <Pressable
        onPress={toggleDropdown}
        style={[
          styles.header,
          {
            backgroundColor: !isDark ? baseColors.baseBg : baseColors.black600,
            borderRadius: 20,
          },
        ]}
      >
        <Typography type={selectedLabel ? "base" : "secondary"}>
          {selectedLabel || placeholder}
        </Typography>
        <Animated.View style={{ transform: [{ rotateZ }] }}>
          <Typography style={styles.arrow}>
            <ArrowIcon color={baseColors.primary} />
          </Typography>
        </Animated.View>
      </Pressable>

      <Animated.View
        style={[
          styles.dropdown,
          {
            ...blockShadow,
            opacity: contentOpacity,
            transform: [{ scale: contentScale }],
            backgroundColor: !isDark ? baseColors.white : baseColors.black600,
          },
        ]}
        pointerEvents={isOpen ? "auto" : "none"}
      >
        <FlatList
          data={options}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                onSelect(item.value);
                setIsOpen(false);
              }}
              style={({ pressed }) => [
                styles.option,
                pressed && styles.optionPressed,
                {
                  // borderBottomColor: isDark
                  //   ? baseColors.baseBg
                  //   : baseColors.white,
                  // borderBottomWidth: 1,
                },
              ]}
            >
              <Typography style={styles.optionText}>{item.label}</Typography>
            </Pressable>
          )}
        />
      </Animated.View>
    </View>
  );
};

export default MainSelect;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    position: "relative",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    height: 50,
  },
  arrow: {
    fontSize: 16,
    color: "#333",
  },
  dropdown: {
    marginTop: 8,

    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  optionPressed: {
    backgroundColor: "#f0f0f0",
    // transitionDelay: "100ms",
  },
  optionText: {
    fontSize: 16,
  },
  label: {
    marginBottom: 4,
    fontSize: 16,
  },
});
