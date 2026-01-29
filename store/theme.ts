import AsyncStorage from "@react-native-async-storage/async-storage";
import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import { Appearance } from "react-native";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type ThemeName = "light" | "dark";

interface ThemeState {
  themeName: ThemeName;
  theme: typeof DarkTheme;
  toggleTheme: (v: ThemeName) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      themeName: DefaultTheme.dark ? "dark" : "light",
      theme: DefaultTheme,
      toggleTheme: (theme: ThemeName) => {
        const next: ThemeName = theme;
        Appearance.setColorScheme(next);
        set({
          themeName: next,
          theme: next === "light" ? DefaultTheme : DarkTheme,
        });
      },
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
