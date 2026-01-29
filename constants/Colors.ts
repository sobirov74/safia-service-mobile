/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#000000",
    background: "#fff",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    primary: "#DCC38B",
    textGray: "#A9A9A9",
    black800: "#212121",
    danger: "#CF0000",
    border: "#EFEEEA",
    link: "#0000FF",
    white: "#fff",
  },
  dark: {
    text: "#fff",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    primary: "#DCC38B",
    textGray: "#727272",
    danger: "#FF5757",
    black800: "#212121",
    border: "#414141",
    link: "#76a3f2ff",
    white: "#fff",
  },
};

export const baseColors = {
  primary: "#DCC38B",
  black: "#000000",
  white: "#fff",
  black800: "#212121",
  black600: "#323232",
  baseBg: "#F9F8F6",
  textGray: "#727272",
  lightTextGray: "#A9A9A9",
  success: "#03A803",
  danger: "#CF0000",
};
