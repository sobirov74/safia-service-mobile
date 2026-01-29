import ArrowIcon from "@/assets/icons/arrow.svg";
import { baseColors } from "@/constants/Colors";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";
import Typography, { Weight } from "../Typography";

interface Props {
  onPress?: () => void;
  count: number;
  title: string;
  subTitle?: string;
}

const TaskItem = ({ onPress, count, title, subTitle }: Props) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  return (
    <Pressable
      onPress={onPress}
      // key={item.name}
      style={[
        {
          backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
        },
        styles.taskItem,
      ]}
    >
      <View
        style={[
          styles.counter,
          {
            backgroundColor: isDark ? baseColors.black : baseColors.white,
          },
        ]}
      >
        <Typography
          weight={Weight.bold}
          style={{ fontSize: 20, color: baseColors.primary }}
        >
          {count}
        </Typography>
      </View>

      <View style={{ justifyContent: "center" }}>
        <Typography>{title}</Typography>
        <View
          style={{
            minWidth: "100%",

            // marginTop: 4,
          }}
        >
          {subTitle && (
            <Typography
              style={{
                // textOverflow: "ellipsis",
                width: "100%",
              }}
              type="secondary"
              ellipsizeMode="tail"
            >
              {subTitle}
            </Typography>
          )}
        </View>
      </View>

      <ArrowIcon
        style={{
          position: "absolute",
          right: 16,
          top: "50%",
        }}
        color={baseColors.primary}
      />
    </Pressable>
  );
};

export default TaskItem;

const styles = StyleSheet.create({
  counter: {
    height: 50,
    width: 50,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  taskItem: {
    position: "relative",

    gap: 12,
    flexDirection: "row",
    marginTop: 8,
    borderRadius: 20,
    padding: 8,
  },
});
